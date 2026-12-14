'use client';

import React, { useMemo, useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  CheckCircle2,
  Clapperboard,
  Crown,
  Lock,
  Play,
  Trophy,
} from 'lucide-react';
import { LevelItem, LevelSection } from '@/lib/curriculumSections';
import { prefetchCurriculumRound } from '@/lib/contentDb';
import { getConceptForLevel, hasPlannedConceptForLevel } from '@/components/practice/concepts/registry';

export interface QuestStagePathProps {
  rawLang: string;
  moduleId: string;
  isEn: boolean;
  isLocalServer: boolean;
  sections: LevelSection[];
  clearedLevels: Set<number>;
  currentActiveLevel: number;
  sfxEnabled: boolean;
  activeNodeRef: React.MutableRefObject<HTMLDivElement | null>;
}

interface ChapterTheme {
  main: string;
  light: string;
  lip: string;
  glow: string;
  softBg: string;
}

// Duolingo-inspired 7-color signature chapter palette cycling cleanly across all sections
const CHAPTER_THEMES: ChapterTheme[] = [
  { main: '#10b981', light: '#34d399', lip: '#047857', glow: 'rgba(16, 185, 129, 0.45)', softBg: 'rgba(16, 185, 129, 0.16)' }, // Emerald
  { main: '#0ea5e9', light: '#38bdf8', lip: '#0369a1', glow: 'rgba(14, 165, 233, 0.45)', softBg: 'rgba(14, 165, 233, 0.16)' }, // Sky
  { main: '#8b5cf6', light: '#a78bfa', lip: '#6d28d9', glow: 'rgba(139, 92, 246, 0.45)', softBg: 'rgba(139, 92, 246, 0.16)' }, // Violet
  { main: '#f59e0b', light: '#fbbf24', lip: '#b45309', glow: 'rgba(245, 158, 11, 0.45)', softBg: 'rgba(245, 158, 11, 0.16)' }, // Amber
  { main: '#f43f5e', light: '#fb7185', lip: '#be123c', glow: 'rgba(244, 63, 94, 0.45)', softBg: 'rgba(244, 63, 94, 0.16)' },  // Rose
  { main: '#06b6d4', light: '#22d3ee', lip: '#0e7490', glow: 'rgba(6, 182, 212, 0.45)', softBg: 'rgba(6, 182, 212, 0.16)' },  // Cyan
  { main: '#6366f1', light: '#818cf8', lip: '#4338ca', glow: 'rgba(99, 102, 241, 0.45)', softBg: 'rgba(99, 102, 241, 0.16)' }, // Indigo
];

const PATH_W = 680;
const CENTER_X = PATH_W / 2;
const WAVE_AMP = 158;
const ROW_STEP = 144;
const TOP_PAD = 88;
const BOTTOM_PAD = 76;

function getNodeCoords(sectionIdx: number, levelIdx: number, totalInSection: number) {
  const dir = sectionIdx % 2 === 0 ? 1 : -1;
  const isEdge = levelIdx === 0 || levelIdx === totalInSection - 1;
  const amp = isEdge ? WAVE_AMP * 0.25 : WAVE_AMP;
  const x = CENTER_X + Math.sin(levelIdx * 0.96 + 0.35) * amp * dir;
  const y = TOP_PAD + levelIdx * ROW_STEP;
  return { x, y };
}

function getShortNodeLabel(level: LevelItem, isEn: boolean): string {
  if (level.shortTitle) {
    return level.shortTitle;
  }
  if (level.syntaxTags && level.syntaxTags.length > 0) {
    return level.syntaxTags[0];
  }
  const full = isEn ? level.title_en : level.title_ko;
  return full.length > 18 ? `${full.slice(0, 17)}…` : full;
}

export default function QuestStagePath({
  rawLang,
  moduleId,
  isEn,
  isLocalServer,
  sections,
  clearedLevels,
  currentActiveLevel,
  sfxEnabled,
  activeNodeRef,
}: QuestStagePathProps) {
  const router = useRouter();

  const [hoveredLevel, setHoveredLevel] = useState<{
    level: LevelItem;
    sectionNumber: number;
    theme: ChapterTheme;
    isBoss: boolean;
    isCleared: boolean;
    isCurrent: boolean;
    isLocked: boolean;
    hasConcept: boolean;
    isConceptPlanned: boolean;
  } | null>(null);
  const [hoverAnchor, setHoverAnchor] = useState<{ cx: number; top: number; bottom: number } | null>(null);
  const [lockedToast, setLockedToast] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const railRef = useRef<HTMLDivElement | null>(null);
  const railBtnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [visibleSectionId, setVisibleSectionId] = useState<string | null>(() => {
    const activeSec = sections.find((s) => s.levels.some((l) => l.levelNumber === currentActiveLevel));
    return activeSec?.id ?? sections[0]?.id ?? null;
  });

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || sections.length === 0) return;

    const updateVisibleSection = () => {
      if (sections.length === 0) return;
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24) {
        const lastId = sections[sections.length - 1].id;
        setVisibleSectionId((prev) => (prev === lastId ? prev : lastId));
        return;
      }
      const triggerY = Math.max(140, window.innerHeight * 0.35);
      let nextId = sections[0].id;
      for (const sec of sections) {
        const el = sectionRefs.current[sec.id];
        if (el && el.getBoundingClientRect().top <= triggerY) {
          nextId = sec.id;
        }
      }
      setVisibleSectionId((prev) => (prev === nextId ? prev : nextId));
    };

    let scrollRaf = 0;
    const onScrollOrResize = () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = 0;
        updateVisibleSection();
      });
    };

    updateVisibleSection();
    const initRaf = requestAnimationFrame(() => {
      updateVisibleSection();
    });

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    return () => {
      cancelAnimationFrame(initRaf);
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [sections]);

  useEffect(() => {
    if (!visibleSectionId) return;
    const rail = railRef.current;
    const btn = railBtnRefs.current[visibleSectionId];
    if (!rail || !btn) return;
    const btnTop = btn.offsetTop;
    const btnBottom = btnTop + btn.offsetHeight;
    if (btnTop < rail.scrollTop + 6) {
      rail.scrollTop = Math.max(0, btnTop - 10);
    } else if (btnBottom > rail.scrollTop + rail.clientHeight - 6) {
      rail.scrollTop = btnBottom - rail.clientHeight + 10;
    }
  }, [visibleSectionId]);

  useEffect(() => {
    const onScroll = () => setHoveredLevel(null);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const playTone = (kind: 'hover' | 'start' | 'locked' | 'jump') => {
    if (!sfxEnabled || typeof window === 'undefined') return;
    try {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtxRef.current) audioCtxRef.current = new Ctx();
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') void ctx.resume();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);

      if (kind === 'hover') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(660, now);
        osc.frequency.exponentialRampToValueAtTime(860, now + 0.04);
        gain.gain.setValueAtTime(0.022, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.055);
      } else if (kind === 'jump') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(720, now + 0.06);
        gain.gain.setValueAtTime(0.03, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);
        osc.start(now);
        osc.stop(now + 0.08);
      } else if (kind === 'start') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.setValueAtTime(783.99, now + 0.065);
        gain.gain.setValueAtTime(0.042, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.17);
        osc.start(now);
        osc.stop(now + 0.18);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(210, now);
        osc.frequency.exponentialRampToValueAtTime(155, now + 0.08);
        gain.gain.setValueAtTime(0.03, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
        osc.start(now);
        osc.stop(now + 0.095);
      }
    } catch {
      // Ignore browser autoplay restrictions before first gesture
    }
  };

  const hoverCardPos = useMemo(() => {
    if (typeof window === 'undefined' || !hoverAnchor) {
      return { left: 0, top: 0, transform: 'translate(-50%, -100%)' };
    }
    const cardW = Math.min(420, window.innerWidth - 24);
    const minLeft = cardW / 2 + 12;
    const maxLeft = Math.max(minLeft, window.innerWidth - cardW / 2 - 12);
    const left = Math.max(minLeft, Math.min(maxLeft, hoverAnchor.cx));

    if (hoverAnchor.top < 210) {
      return {
        left,
        top: hoverAnchor.bottom + 36,
        transform: 'translateX(-50%)',
      };
    }
    return {
      left,
      top: hoverAnchor.top - 16,
      transform: 'translate(-50%, -100%)',
    };
  }, [hoverAnchor]);

  const handleStageClick = (level: LevelItem, isLocked: boolean) => {
    if (isLocked) {
      playTone('locked');
      setLockedToast(
        isEn
          ? `Complete LV ${currentActiveLevel} first to unlock LV ${level.levelNumber}!`
          : `${currentActiveLevel}단계를 먼저 완료하면 ${level.levelNumber}단계가 열립니다!`
      );
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      toastTimerRef.current = setTimeout(() => setLockedToast(null), 2400);
      return;
    }
    playTone('start');
    router.push(`/practice/${rawLang}/${level.levelNumber}`);
  };

  const scrollToSection = (sectionId: string) => {
    playTone('jump');
    setVisibleSectionId(sectionId);
    sectionRefs.current[sectionId]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div style={{ position: 'relative', width: '100%', paddingBottom: '96px' }}>
      <style>{`
        @keyframes stageOrbitSpin {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
        @keyframes stageDashFlow {
          from { stroke-dashoffset: 30; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes stageFloatBob {
          0%, 100% { transform: translate(-50%, 0px); }
          50% { transform: translate(-50%, -5px); }
        }
        @keyframes stagePulseRing {
          0% { transform: translate(-50%, -50%) scale(0.92); opacity: 0.78; }
          75% { transform: translate(-50%, -50%) scale(1.48); opacity: 0; }
          100% { transform: translate(-50%, -50%) scale(1.48); opacity: 0; }
        }
        @keyframes stageStarTwinkle {
          0%, 100% { opacity: 0.28; }
          50% { opacity: 0.92; }
        }
        .stage-orbit-spin {
          animation: stageOrbitSpin 9s linear infinite;
        }
        .stage-dash-flow {
          animation: stageDashFlow 1.5s linear infinite;
        }
        .stage-player-pin {
          animation: stageFloatBob 2.3s ease-in-out infinite;
        }
        .stage-pulse-ring {
          animation: stagePulseRing 2.4s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }
        .stage-star-twinkle {
          animation: stageStarTwinkle 4.2s ease-in-out infinite;
        }
        .stage-node-btn {
          transition: transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.2s ease, box-shadow 0.2s ease;
        }
        .stage-node-btn:hover {
          transform: translateY(-2px) scale(1.09);
        }
        .stage-node-btn:active {
          transform: translateY(3px) scale(0.96);
        }
        @media (max-width: 960px) {
          .stage-chapter-rail {
            display: none !important;
          }
        }
      `}</style>

      {/* Main Centered Winding S-Curve Chapter Stack */}
      <div
        style={{
          maxWidth: '760px',
          margin: '0 auto',
          padding: '0 16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '26px',
        }}
      >
        {sections.map((section, sIdx) => {
          const theme = CHAPTER_THEMES[sIdx % CHAPTER_THEMES.length];
          const sectionCleared = section.levels.filter((l) => clearedLevels.has(l.levelNumber)).length;
          const totalInSec = section.levels.length;
          const isSecComplete = totalInSec > 0 && sectionCleared === totalInSec;
          const hasActive = section.levels.some((l) => l.levelNumber === currentActiveLevel);
          const secPct = totalInSec > 0 ? Math.round((sectionCleared / totalInSec) * 100) : 0;

          const points = section.levels.map((lvl, lIdx) => ({
            level: lvl,
            ...getNodeCoords(sIdx, lIdx, totalInSec),
            isBoss: lIdx === totalInSec - 1 && totalInSec > 1,
          }));
          const canvasH = TOP_PAD + Math.max(0, totalInSec - 1) * ROW_STEP + BOTTOM_PAD;

          return (
            <div
              key={section.id}
              ref={(el) => {
                sectionRefs.current[section.id] = el;
              }}
              style={{
                scrollMarginTop: '94px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              {/* Duolingo-Style Vivid Per-Chapter Banner on Dark Starry Sky */}
              <div
                style={{
                  width: '100%',
                  maxWidth: '680px',
                  borderRadius: '20px',
                  background: `linear-gradient(135deg, ${theme.main}33 0%, rgba(15, 23, 42, 0.94) 75%)`,
                  border: `1.8px solid ${hasActive || isSecComplete ? theme.light : `${theme.main}88`}`,
                  boxShadow: hasActive
                    ? `0 12px 30px -8px ${theme.glow}, inset 0 1px 0 rgba(255,255,255,0.12)`
                    : `0 8px 24px -8px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255,255,255,0.08)`,
                  padding: '15px 20px 14px',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                    <span
                      style={{
                        padding: '3px 10px',
                        borderRadius: '999px',
                        background: theme.main,
                        color: '#ffffff',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.73rem',
                        fontWeight: 900,
                        letterSpacing: '0.04em',
                        boxShadow: `0 3px 10px ${theme.glow}`,
                        flexShrink: 0,
                      }}
                    >
                      {isEn
                        ? `CH ${String(section.sectionNumber).padStart(2, '0')}`
                        : `챕터 ${String(section.sectionNumber).padStart(2, '0')}`}
                    </span>
                    <h2
                      style={{
                        margin: 0,
                        fontSize: '1.08rem',
                        fontWeight: 900,
                        color: '#f8fafc',
                      }}
                    >
                      {isEn ? section.title_en : section.title_ko}
                    </h2>
                  </div>

                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.8rem',
                        fontWeight: 800,
                        color: theme.light,
                      }}
                    >
                      {sectionCleared} / {totalInSec}
                    </span>
                    {isSecComplete && (
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '3px',
                          padding: '2px 8px',
                          borderRadius: '999px',
                          background: 'rgba(245, 158, 11, 0.2)',
                          border: '1px solid rgba(251, 191, 36, 0.65)',
                          color: '#fde68a',
                          fontSize: '0.7rem',
                          fontWeight: 900,
                        }}
                      >
                        <Crown size={11} />
                        {isEn ? 'Clear' : '정복'}
                      </span>
                    )}
                  </div>
                </div>

                {/* Slim bottom progress stripe */}
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    bottom: 0,
                    height: '3.5px',
                    background: 'rgba(148, 163, 184, 0.2)',
                  }}
                >
                  <div
                    style={{
                      width: `${secPct}%`,
                      height: '100%',
                      background: `linear-gradient(90deg, ${theme.main}, ${theme.light})`,
                      boxShadow: `0 0 8px ${theme.glow}`,
                      transition: 'width 0.3s ease',
                    }}
                  />
                </div>
              </div>

              {/* Winding S-Curve Dark Starry Stage Path Canvas */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  maxWidth: `${PATH_W}px`,
                  height: `${canvasH}px`,
                  contentVisibility: hasActive ? undefined : 'auto',
                  containIntrinsicSize: hasActive ? undefined : `auto ${canvasH}px`,
                }}
              >
                {/* SVG Star Clusters & Glowing S-Curve Trails */}
                <svg
                  viewBox={`0 0 ${PATH_W} ${canvasH}`}
                  preserveAspectRatio="none"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    pointerEvents: 'none',
                    overflow: 'visible',
                  }}
                >
                  {/* Luminous starry night-sky sparkles & mini constellations in open margins */}
                  <g>
                    <line x1={48} y1={Math.min(canvasH - 80, 120)} x2={88} y2={Math.min(canvasH - 50, 168)} stroke={theme.light} strokeWidth={0.85} strokeDasharray="2 4" opacity={0.34} />
                    <line x1={PATH_W - 46} y1={Math.round(canvasH * 0.66)} x2={PATH_W - 88} y2={Math.round(canvasH * 0.72)} stroke={theme.light} strokeWidth={0.85} strokeDasharray="2 4" opacity={0.34} />
                    {[
                      { x: 48, y: Math.min(canvasH - 80, 120), s: 7.5, c: theme.light, d: '0.2s', sp: true },
                      { x: 88, y: Math.min(canvasH - 50, 168), s: 2.6, c: '#e2e8f0', d: '1.1s', sp: false },
                      { x: PATH_W - 48, y: Math.min(canvasH - 60, 210), s: 7, c: '#f8fafc', d: '1.4s', sp: true },
                      { x: 64, y: Math.round(canvasH * 0.5), s: 6.5, c: theme.light, d: '2.1s', sp: true },
                      { x: PATH_W - 46, y: Math.round(canvasH * 0.66), s: 8, c: theme.light, d: '0.9s', sp: true },
                      { x: PATH_W - 88, y: Math.round(canvasH * 0.72), s: 2.6, c: '#cbd5e1', d: '1.8s', sp: false },
                      { x: 58, y: Math.max(80, canvasH - 110), s: 7, c: '#f8fafc', d: '2.6s', sp: true },
                    ].map((st, i) =>
                      st.sp ? (
                        <path
                          key={i}
                          d={`M ${st.x} ${st.y - st.s} Q ${st.x} ${st.y} ${st.x + st.s} ${st.y} Q ${st.x} ${st.y} ${st.x} ${st.y + st.s} Q ${st.x} ${st.y} ${st.x - st.s} ${st.y} Q ${st.x} ${st.y} ${st.x} ${st.y - st.s} Z`}
                          fill={st.c}
                          className="stage-star-twinkle"
                          style={{ animationDelay: st.d }}
                        />
                      ) : (
                        <circle
                          key={i}
                          cx={st.x}
                          cy={st.y}
                          r={st.s}
                          fill={st.c}
                          className="stage-star-twinkle"
                          style={{ animationDelay: st.d }}
                        />
                      )
                    )}
                  </g>

                  {/* Connecting S-Curve Trails */}
                  {points.slice(0, -1).map((p1, idx) => {
                    const p0 = idx > 0 ? points[idx - 1] : p1;
                    const p2 = points[idx + 1];
                    const p3 = idx + 2 < points.length ? points[idx + 2] : p2;
                    const cp1x = p1.x + (p2.x - p0.x) / 6;
                    const cp1y = p1.y + (p2.y - p0.y) / 6;
                    const cp2x = p2.x - (p3.x - p1.x) / 6;
                    const cp2y = p2.y - (p3.y - p1.y) / 6;
                    const d = `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;

                    const c1 = clearedLevels.has(p1.level.levelNumber);
                    const c2 = clearedLevels.has(p2.level.levelNumber);
                    const isActiveNext = c1 && p2.level.levelNumber === currentActiveLevel;
                    const isBothCleared = c1 && c2;
                    const isEdgeHovered =
                      hoveredLevel &&
                      (hoveredLevel.level.levelNumber === p1.level.levelNumber ||
                        hoveredLevel.level.levelNumber === p2.level.levelNumber);

                    let stroke = '#475569';
                    let strokeWidth = 3;
                    let opacity = 0.52;
                    let strokeDasharray: string | undefined = '7 8';
                    let animateFlow = false;

                    if (isBothCleared) {
                      stroke = theme.light;
                      strokeWidth = 4.6;
                      opacity = 0.96;
                      strokeDasharray = undefined;
                    } else if (isActiveNext) {
                      stroke = theme.light;
                      strokeWidth = 3.8;
                      opacity = 0.9;
                      strokeDasharray = '7 8';
                      animateFlow = true;
                    } else if (isEdgeHovered) {
                      stroke = theme.light;
                      strokeWidth = 3.4;
                      opacity = 0.72;
                      strokeDasharray = '7 8';
                      animateFlow = true;
                    }

                    return (
                      <path
                        key={`${p1.level.levelNumber}-${p2.level.levelNumber}`}
                        d={d}
                        fill="none"
                        stroke={stroke}
                        strokeWidth={strokeWidth}
                        strokeDasharray={strokeDasharray}
                        strokeLinecap="round"
                        opacity={opacity}
                        className={animateFlow ? 'stage-dash-flow' : undefined}
                        style={{
                          transition: 'stroke 0.2s ease, opacity 0.2s ease, stroke-width 0.2s ease',
                        }}
                      />
                    );
                  })}
                </svg>

                {/* Duolingo-Style 3D Per-Chapter Colored Circular Stage Nodes */}
                {points.map((pt) => {
                  const { level, x, y, isBoss } = pt;
                  const isCleared = clearedLevels.has(level.levelNumber);
                  const isCurrent = !isCleared && level.levelNumber === currentActiveLevel;
                  const isLocked = !isLocalServer && !isCleared && !isCurrent;
                  const isHov = hoveredLevel?.level.levelNumber === level.levelNumber;
                  const conceptLookupKey = moduleId === 'py-basic' ? 'python' : moduleId;
                  const hasLiveConcept = Boolean(getConceptForLevel(conceptLookupKey, level.levelNumber));
                  const isConceptPlanned = !hasLiveConcept && hasPlannedConceptForLevel(moduleId, level.levelNumber);
                  const hasConcept = hasLiveConcept || isConceptPlanned;

                  const r = isBoss ? 35 : isCurrent ? 34 : 29;
                  const diameter = r * 2;
                  const orbitSize = diameter + 22;
                  const orbitR = r + 7;
                  const leftPct = (x / PATH_W) * 100;
                  const shortLabel = getShortNodeLabel(level, isEn);

                  const isColored = isCleared || isCurrent || !isLocked;

                  const btnBg = isCurrent
                    ? `linear-gradient(155deg, ${theme.light} 0%, ${theme.main} 100%)`
                    : isCleared
                      ? `linear-gradient(155deg, ${theme.main} 0%, ${theme.lip} 100%)`
                      : !isLocked
                        ? `linear-gradient(155deg, ${theme.main}cc 0%, ${theme.lip}dd 100%)`
                        : 'linear-gradient(155deg, #273449 0%, #1e293b 100%)';

                  const btnShadow = isCurrent
                    ? `0 6px 0 ${theme.lip}, 0 0 0 5px ${theme.softBg}, 0 12px 28px ${theme.glow}`
                    : isCleared
                      ? `0 5px 0 ${theme.lip}, 0 0 20px ${theme.glow}`
                      : !isLocked
                        ? `0 5px 0 ${theme.lip}, 0 8px 18px rgba(0, 0, 0, 0.35)`
                        : '0 5px 0 #0f172a, 0 8px 16px rgba(0, 0, 0, 0.35)';

                  return (
                    <div
                      key={level.levelNumber}
                      ref={isCurrent ? activeNodeRef : undefined}
                      style={{
                        position: 'absolute',
                        left: `${leftPct}%`,
                        top: `${y}px`,
                        width: `${diameter}px`,
                        height: `${diameter}px`,
                        transform: 'translate(-50%, -50%)',
                        zIndex: isHov ? 20 : isCurrent ? 12 : isCleared ? 8 : 5,
                      }}
                    >
                      {/* Expanding Pulse Ring + Floating Chapter-Colored "NEXT STAGE" Pin */}
                      {isCurrent && (
                        <>
                          <div
                            className="stage-pulse-ring"
                            style={{
                              position: 'absolute',
                              left: '50%',
                              top: '50%',
                              width: `${diameter + 16}px`,
                              height: `${diameter + 16}px`,
                              borderRadius: '999px',
                              border: `2.5px solid ${theme.light}`,
                              pointerEvents: 'none',
                              zIndex: 0,
                            }}
                          />
                          {!isHov && (
                            <div
                              className="stage-player-pin"
                              style={{
                                position: 'absolute',
                                bottom: 'calc(100% + 9px)',
                                left: '50%',
                                zIndex: 14,
                                pointerEvents: 'none',
                                display: 'inline-flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                              }}
                            >
                              <div
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '4px',
                                  padding: '3px 10px',
                                  borderRadius: '999px',
                                  background: theme.main,
                                  color: '#ffffff',
                                  fontSize: '0.68rem',
                                  fontWeight: 900,
                                  whiteSpace: 'nowrap',
                                  border: `1.5px solid ${theme.light}`,
                                  boxShadow: `0 6px 16px ${theme.glow}`,
                                }}
                              >
                                <span>🚀</span>
                                <span>{isEn ? 'NEXT STAGE' : '도전하기'}</span>
                              </div>
                              <div
                                style={{
                                  width: 0,
                                  height: 0,
                                  borderLeft: '5px solid transparent',
                                  borderRight: '5px solid transparent',
                                  borderTop: `5px solid ${theme.main}`,
                                  marginTop: '-1px',
                                }}
                              />
                            </div>
                          )}
                        </>
                      )}

                      {/* Hover Rotating Orbit Ring in Chapter Color */}
                      {isHov && (
                        <svg
                          width={orbitSize}
                          height={orbitSize}
                          viewBox={`0 0 ${orbitSize} ${orbitSize}`}
                          className="stage-orbit-spin"
                          style={{
                            position: 'absolute',
                            left: '50%',
                            top: '50%',
                            pointerEvents: 'none',
                            zIndex: 1,
                          }}
                        >
                          <circle
                            cx={orbitSize / 2}
                            cy={orbitSize / 2}
                            r={orbitR}
                            fill="none"
                            stroke={isColored ? theme.light : '#94a3b8'}
                            strokeWidth={2.4}
                            strokeDasharray="10 6 4 6"
                            strokeLinecap="round"
                            opacity={0.92}
                          />
                        </svg>
                      )}

                      {/* 3D Tactile Stage Circle Button */}
                      <button
                        type="button"
                        className="stage-node-btn"
                        onMouseEnter={(e) => {
                          const rect = e.currentTarget.getBoundingClientRect();
                          if (hoveredLevel?.level.levelNumber !== level.levelNumber) playTone('hover');
                          if (!isLocked) prefetchCurriculumRound(rawLang, level.levelNumber);
                          setHoveredLevel({
                            level,
                            sectionNumber: section.sectionNumber,
                            theme,
                            isBoss,
                            isCleared,
                            isCurrent,
                            isLocked,
                            hasConcept,
                            isConceptPlanned,
                          });
                          setHoverAnchor({
                            cx: rect.left + rect.width / 2,
                            top: rect.top,
                            bottom: rect.bottom,
                          });
                        }}
                        onMouseLeave={() =>
                          setHoveredLevel((prev) =>
                            prev?.level.levelNumber === level.levelNumber ? null : prev
                          )
                        }
                        onClick={() => handleStageClick(level, isLocked)}
                        style={{
                          position: 'relative',
                          width: '100%',
                          height: '100%',
                          borderRadius: '999px',
                          background: btnBg,
                          border: `${isCurrent ? 3 : 2}px solid ${
                            isCurrent
                              ? '#ffffff'
                              : isColored
                                ? theme.light
                                : '#334155'
                          }`,
                          boxSizing: 'border-box',
                          boxShadow: btnShadow,
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: isLocked ? 'not-allowed' : 'pointer',
                          padding: 0,
                          zIndex: 2,
                        }}
                      >
                        {isCurrent ? (
                          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', lineHeight: 1 }}>
                            <Play size={14} color="#ffffff" fill="#ffffff" style={{ marginBottom: '2px', marginLeft: '2px' }} />
                            <span
                              style={{
                                fontFamily: 'var(--font-mono)',
                                fontSize: '0.8rem',
                                fontWeight: 900,
                                color: '#ffffff',
                              }}
                            >
                              {String(level.levelNumber).padStart(2, '0')}
                            </span>
                          </div>
                        ) : isBoss ? (
                          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', lineHeight: 1 }}>
                            <Trophy
                              size={15}
                              color={isColored ? '#fef08a' : '#64748b'}
                              style={{ marginBottom: '2px' }}
                            />
                            <span
                              style={{
                                fontFamily: 'var(--font-mono)',
                                fontSize: '0.8rem',
                                fontWeight: 900,
                                color: isColored ? '#ffffff' : '#94a3b8',
                              }}
                            >
                              {String(level.levelNumber).padStart(2, '0')}
                            </span>
                          </div>
                        ) : (
                          <span
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.96rem',
                              fontWeight: 900,
                              color: isColored ? '#ffffff' : '#94a3b8',
                            }}
                          >
                            {String(level.levelNumber).padStart(2, '0')}
                          </span>
                        )}

                        {/* Bottom-Right Lock Mini Badge */}
                        {isLocked && (
                          <span
                            style={{
                              position: 'absolute',
                              right: '-2px',
                              bottom: '-2px',
                              width: '18px',
                              height: '18px',
                              borderRadius: '999px',
                              background: '#0f172a',
                              border: '1.5px solid #475569',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              zIndex: 4,
                            }}
                          >
                            <Lock size={9} color="#94a3b8" />
                          </span>
                        )}

                        {/* Bottom-Left Concept Animation Indicator */}
                        {hasConcept && (
                          <span
                            title={
                              isConceptPlanned
                                ? isEn
                                  ? 'Concept animation planned'
                                  : '개념 애니메이션 예정'
                                : isEn
                                  ? 'Concept animation included'
                                  : '개념 애니메이션 포함'
                            }
                            style={{
                              position: 'absolute',
                              left: '-9px',
                              bottom: '-5px',
                              width: '28px',
                              height: '28px',
                              borderRadius: '999px',
                              background: isConceptPlanned
                                ? 'rgba(139, 92, 246, 0.22)'
                                : isLocked
                                  ? 'linear-gradient(135deg, #334155, #1e293b)'
                                  : 'linear-gradient(135deg, #14b8a6, #0f766e)',
                              border: isConceptPlanned
                                ? '1.5px solid rgba(196, 181, 253, 0.7)'
                                : '2px solid #0f172a',
                              color: isConceptPlanned ? '#ddd6fe' : isLocked ? '#cbd5e1' : '#ffffff',
                              boxShadow: isConceptPlanned
                                ? '0 3px 10px rgba(139, 92, 246, 0.35)'
                                : isLocked
                                  ? '0 3px 8px rgba(0, 0, 0, 0.45)'
                                  : '0 4px 12px rgba(20, 184, 166, 0.55)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              zIndex: 4,
                            }}
                          >
                            <Clapperboard size={14} strokeWidth={2.3} />
                          </span>
                        )}
                      </button>

                      {/* Crisp High-Contrast Label Underneath Stage Circle */}
                      <div
                        style={{
                          position: 'absolute',
                          top: 'calc(100% + 10px)',
                          left: '50%',
                          transform: 'translateX(-50%)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          padding: '3px 11px',
                          borderRadius: '8px',
                          background: 'rgba(15, 23, 42, 0.88)',
                          border: isCurrent
                            ? `1px solid ${theme.light}`
                            : isColored
                              ? `1px solid ${theme.main}66`
                              : '1px solid rgba(51, 65, 85, 0.85)',
                          color: isCurrent ? '#ffffff' : isColored ? '#f1f5f9' : '#cbd5e1',
                          fontSize: '0.88rem',
                          lineHeight: 1.3,
                          fontWeight: isCurrent || isCleared || isBoss ? 800 : 700,
                          whiteSpace: 'nowrap',
                          maxWidth: '230px',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          pointerEvents: 'none',
                        }}
                      >
                        {isBoss ? (
                          <span style={{ color: '#fde047', fontWeight: 900, letterSpacing: '0.06em' }}>
                            CHALLENGE
                          </span>
                        ) : (
                          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{shortLabel}</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Dark Glass Right-Edge Chapter Quick-Jump Rail with Scroll-Spy Highlight */}
      {sections.length >= 2 && (
        <div
          ref={railRef}
          className="stage-chapter-rail"
          style={{
            position: 'fixed',
            right: '18px',
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 25,
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
            padding: '7px 5px',
            borderRadius: '999px',
            background: 'rgba(15, 23, 42, 0.94)',
            border: '1px solid rgba(51, 65, 85, 0.9)',
            boxShadow: '0 10px 26px rgba(0, 0, 0, 0.45)',
            maxHeight: '72vh',
            overflowY: 'auto',
            scrollbarWidth: 'none',
          }}
        >
          {sections.map((sec, idx) => {
            const theme = CHAPTER_THEMES[idx % CHAPTER_THEMES.length];
            const done = sec.levels.every((l) => clearedLevels.has(l.levelNumber));
            const isPlayActive = sec.levels.some((l) => l.levelNumber === currentActiveLevel);
            const isCurrentView = visibleSectionId === sec.id;
            return (
              <button
                key={sec.id}
                ref={(el) => {
                  railBtnRefs.current[sec.id] = el;
                }}
                type="button"
                data-testid={`stage-rail-btn-${sec.sectionNumber}`}
                aria-current={isCurrentView ? 'true' : undefined}
                onClick={() => scrollToSection(sec.id)}
                title={`${String(sec.sectionNumber).padStart(2, '0')} · ${isEn ? sec.title_en : sec.title_ko}`}
                style={{
                  width: '28px',
                  height: '24px',
                  borderRadius: '999px',
                  border: isCurrentView
                    ? `1.5px solid ${theme.light}`
                    : isPlayActive
                      ? `1.5px solid ${theme.main}99`
                      : '1.5px solid transparent',
                  background: isCurrentView ? theme.main : done ? `${theme.main}33` : 'transparent',
                  color: isCurrentView ? '#ffffff' : done ? theme.light : isPlayActive ? theme.light : '#94a3b8',
                  boxShadow: isCurrentView ? `0 0 12px ${theme.glow}` : 'none',
                  transform: isCurrentView ? 'scale(1.12)' : 'scale(1)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.67rem',
                  fontWeight: 900,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.15s ease',
                }}
              >
                {String(sec.sectionNumber).padStart(2, '0')}
              </button>
            );
          })}
        </div>
      )}

      {/* Centered-Above Dark-Glass Hover Stage Info Card (420px wide, balanced wrap) */}
      {hoveredLevel && hoverAnchor && (
        <div
          style={{
            position: 'fixed',
            left: `${hoverCardPos.left}px`,
            top: `${hoverCardPos.top}px`,
            transform: hoverCardPos.transform,
            width: 'min(420px, calc(100vw - 24px))',
            borderRadius: '16px',
            background: 'rgba(15, 23, 42, 0.96)',
            border: `1.5px solid ${hoveredLevel.isLocked ? 'rgba(71, 85, 105, 0.9)' : hoveredLevel.theme.light}`,
            boxShadow: hoveredLevel.isLocked
              ? '0 16px 34px rgba(0, 0, 0, 0.55)'
              : `0 16px 34px rgba(0, 0, 0, 0.55), 0 0 22px ${hoveredLevel.theme.glow}`,
            padding: '15px 18px',
            pointerEvents: 'none',
            zIndex: 50,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '7px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  fontWeight: 900,
                  padding: '2px 8px',
                  borderRadius: '6px',
                  background: hoveredLevel.isLocked ? '#1e293b' : hoveredLevel.theme.main,
                  color: hoveredLevel.isLocked ? '#cbd5e1' : '#ffffff',
                }}
              >
                {isEn
                  ? `LV ${String(hoveredLevel.level.levelNumber).padStart(2, '0')}`
                  : `${String(hoveredLevel.level.levelNumber).padStart(2, '0')}단계`}
              </span>
              {hoveredLevel.isBoss && (
                <span
                  style={{
                    padding: '2px 7px',
                    borderRadius: '6px',
                    background: 'rgba(245, 158, 11, 0.2)',
                    border: '1px solid rgba(251, 191, 36, 0.45)',
                    color: '#fde68a',
                    fontSize: '0.7rem',
                    fontWeight: 900,
                  }}
                >
                  🏆 CHALLENGE
                </span>
              )}
              {hoveredLevel.hasConcept && (
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '3px',
                    padding: '2px 7px',
                    borderRadius: '6px',
                    background: hoveredLevel.isConceptPlanned
                      ? 'rgba(139, 92, 246, 0.22)'
                      : 'rgba(20, 184, 166, 0.2)',
                    border: hoveredLevel.isConceptPlanned
                      ? '1px solid rgba(196, 181, 253, 0.55)'
                      : '1px solid rgba(45, 212, 191, 0.4)',
                    color: hoveredLevel.isConceptPlanned ? '#ddd6fe' : '#99f6e4',
                    fontSize: '0.7rem',
                    fontWeight: 800,
                  }}
                >
                  <Clapperboard size={11} />
                  {hoveredLevel.isConceptPlanned
                    ? isEn
                      ? 'Concept Soon'
                      : '개념 예정'
                    : isEn
                      ? 'Concept'
                      : '개념'}
                </span>
              )}
            </div>

            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '0.75rem',
                fontWeight: 800,
                color: hoveredLevel.isCleared
                  ? '#34d399'
                  : hoveredLevel.isCurrent
                    ? hoveredLevel.theme.light
                    : hoveredLevel.isLocked
                      ? '#94a3b8'
                      : '#e2e8f0',
              }}
            >
              {hoveredLevel.isCleared ? (
                <>
                  <CheckCircle2 size={13} />
                  {isEn ? 'Cleared' : '완료'}
                </>
              ) : hoveredLevel.isCurrent ? (
                <>
                  <Play size={12} fill={hoveredLevel.theme.light} />
                  {isEn ? 'Active' : '도전 가능'}
                </>
              ) : hoveredLevel.isLocked ? (
                <>
                  <Lock size={12} />
                  {isEn ? 'Locked' : '잠김'}
                </>
              ) : (
                isEn ? 'Open' : '열림'
              )}
            </span>
          </div>

          <p
            style={{
              margin: '0 0 10px 0',
              fontSize: '0.94rem',
              fontWeight: 800,
              color: '#f8fafc',
              lineHeight: 1.48,
              wordBreak: 'keep-all',
              textWrap: 'balance',
            }}
          >
            {isEn ? hoveredLevel.level.title_en : hoveredLevel.level.title_ko}
          </p>

          {hoveredLevel.level.syntaxTags && hoveredLevel.level.syntaxTags.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
              {hoveredLevel.level.syntaxTags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    padding: '2px 8px',
                    borderRadius: '6px',
                    background: 'rgba(30, 41, 59, 0.9)',
                    border: '1px solid rgba(71, 85, 105, 0.8)',
                    color: '#cbd5e1',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Gentle Toast on Locked Stage Click */}
      {lockedToast && (
        <div
          style={{
            position: 'fixed',
            left: '50%',
            bottom: '24px',
            transform: 'translateX(-50%)',
            padding: '10px 18px',
            borderRadius: '999px',
            background: '#1e293b',
            border: '1px solid #475569',
            color: '#f8fafc',
            fontSize: '0.8rem',
            fontWeight: 700,
            boxShadow: '0 10px 24px rgba(0, 0, 0, 0.45)',
            zIndex: 55,
            whiteSpace: 'nowrap',
          }}
        >
          🔒 {lockedToast}
        </div>
      )}
    </div>
  );
}
