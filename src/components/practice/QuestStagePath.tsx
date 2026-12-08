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
import { getConceptForLevel } from '@/components/practice/concepts/registry';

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

const PATH_W = 680;
const CENTER_X = PATH_W / 2;
const WAVE_AMP = 158;
const ROW_STEP = 124;
const TOP_PAD = 84;
const BOTTOM_PAD = 72;

function getNodeCoords(sectionIdx: number, levelIdx: number, totalInSection: number) {
  const dir = sectionIdx % 2 === 0 ? 1 : -1;
  // Pull first & boss (last) nodes closer to the spine for crisp chapter symmetry
  const isEdge = levelIdx === 0 || levelIdx === totalInSection - 1;
  const amp = isEdge ? WAVE_AMP * 0.25 : WAVE_AMP;
  const x = CENTER_X + Math.sin(levelIdx * 0.96 + 0.35) * amp * dir;
  const y = TOP_PAD + levelIdx * ROW_STEP;
  return { x, y };
}

function getShortNodeLabel(level: LevelItem, isEn: boolean): string {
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
    isBoss: boolean;
    isCleared: boolean;
    isCurrent: boolean;
    isLocked: boolean;
    hasConcept: boolean;
  } | null>(null);
  const [hoverAnchor, setHoverAnchor] = useState<{ cx: number; top: number; bottom: number } | null>(null);
  const [lockedToast, setLockedToast] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Dismiss hover card cleanly on scroll so fixed tooltip never drifts away from its node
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
    sectionRefs.current[sectionId]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div style={{ position: 'relative', width: '100%', paddingBottom: '88px' }}>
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
          0% { transform: translate(-50%, -50%) scale(0.92); opacity: 0.72; }
          75% { transform: translate(-50%, -50%) scale(1.44); opacity: 0; }
          100% { transform: translate(-50%, -50%) scale(1.44); opacity: 0; }
        }
        @keyframes stageCloudFloatA {
          0%, 100% { transform: translateX(0px); }
          50% { transform: translateX(28px); }
        }
        @keyframes stageCloudFloatB {
          0%, 100% { transform: translateX(0px); }
          50% { transform: translateX(-24px); }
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
          animation: stagePulseRing 2.5s cubic-bezier(0.22, 1, 0.36, 1) infinite;
        }
        .stage-cloud-a {
          animation: stageCloudFloatA 32s ease-in-out infinite;
        }
        .stage-cloud-b {
          animation: stageCloudFloatB 40s ease-in-out infinite;
        }
        .stage-node-btn {
          transition: transform 0.24s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
        }
        .stage-node-btn:hover {
          transform: scale(1.11);
        }
        .stage-node-btn:active {
          transform: scale(0.93);
        }
        @media (max-width: 960px) {
          .stage-chapter-rail,
          .stage-ambient-sky {
            display: none !important;
          }
        }
      `}</style>

      {/* Ambient Floating Pastel Clouds in Outer Left/Right Sky Margins (Desktop) */}
      <div
        className="stage-ambient-sky"
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 0,
          overflow: 'hidden',
        }}
      >
        <svg
          className="stage-cloud-a"
          width="176"
          height="78"
          viewBox="-90 -48 180 86"
          style={{ position: 'absolute', left: '4%', top: '20%', opacity: 0.68 }}
        >
          <path
            d="M -78 12 Q -78 -14 -48 -16 Q -34 -44 6 -42 Q 44 -40 54 -14 Q 84 -10 84 14 Q 84 32 58 32 L -56 32 Q -78 32 -78 12 Z"
            fill="#ffffff"
          />
        </svg>
        <svg
          className="stage-cloud-b"
          width="164"
          height="72"
          viewBox="-90 -48 180 86"
          style={{ position: 'absolute', right: '6%', top: '34%', opacity: 0.62 }}
        >
          <path
            d="M -72 10 Q -72 -14 -44 -16 Q -28 -42 10 -38 Q 44 -36 52 -12 Q 80 -8 80 14 Q 80 30 56 30 L -50 30 Q -72 30 -72 10 Z"
            fill="#ffffff"
          />
        </svg>
        <svg
          className="stage-cloud-a"
          width="148"
          height="66"
          viewBox="-90 -48 180 86"
          style={{ position: 'absolute', left: '6%', bottom: '14%', opacity: 0.56 }}
        >
          <path
            d="M -68 10 Q -68 -12 -40 -14 Q -24 -38 12 -34 Q 42 -32 50 -10 Q 76 -6 76 14 Q 76 28 52 28 L -46 28 Q -68 28 -68 10 Z"
            fill="#ffffff"
          />
        </svg>
      </div>

      {/* Main Centered Winding S-Curve Chapter Stack */}
      <div
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: '760px',
          margin: '0 auto',
          padding: '0 16px',
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
        }}
      >
        {sections.map((section, sIdx) => {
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
              {/* Chapter Header Banner */}
              <div
                style={{
                  width: '100%',
                  maxWidth: '680px',
                  borderRadius: '20px',
                  background: isSecComplete
                    ? 'linear-gradient(135deg, #ecfdf5 0%, #ffffff 100%)'
                    : hasActive
                      ? 'linear-gradient(135deg, #e0f2fe 0%, #ffffff 100%)'
                      : 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(6px)',
                  border: isSecComplete
                    ? '2px solid #34d399'
                    : hasActive
                      ? '2px solid #0ea5e9'
                      : '1.5px solid #cbd5e1',
                  boxShadow: hasActive
                    ? '0 10px 26px -8px rgba(14, 165, 233, 0.22)'
                    : '0 6px 18px -6px rgba(15, 23, 42, 0.06)',
                  padding: '15px 20px 13px',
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
                        background: isSecComplete
                          ? '#059669'
                          : hasActive
                            ? '#0284c7'
                            : '#e2e8f0',
                        color: isSecComplete || hasActive ? '#ffffff' : '#475569',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.72rem',
                        fontWeight: 900,
                        letterSpacing: '0.04em',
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
                        fontSize: '1.06rem',
                        fontWeight: 900,
                        color: '#0f172a',
                      }}
                    >
                      {isEn ? section.title_en : section.title_ko}
                    </h2>
                  </div>

                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.78rem',
                        fontWeight: 800,
                        color: isSecComplete ? '#059669' : hasActive ? '#0284c7' : '#64748b',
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
                          background: '#fef3c7',
                          border: '1px solid #fcd34d',
                          color: '#b45309',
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
                    background: 'rgba(203, 213, 225, 0.45)',
                  }}
                >
                  <div
                    style={{
                      width: `${secPct}%`,
                      height: '100%',
                      background: isSecComplete
                        ? '#059669'
                        : 'linear-gradient(90deg, #0ea5e9, #10b981)',
                      transition: 'width 0.3s ease',
                    }}
                  />
                </div>
              </div>

              {/* Winding S-Curve Stage Path Canvas */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  maxWidth: `${PATH_W}px`,
                  height: `${canvasH}px`,
                }}
              >
                {/* SVG Winding S-Curve Connecting Trails */}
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
                  {/* Pastel Biome Topographic Contour Backdrop + Side Scenery Silhouette */}
                  {(() => {
                    const biomeIdx = sIdx % 4;
                    const palette =
                      biomeIdx === 0
                        ? { fill: '#d1fae5', stroke: '#6ee7b7', hill: '#a7f3d0' } // Meadow
                        : biomeIdx === 1
                          ? { fill: '#dbeafe', stroke: '#7dd3fc', hill: '#bae6fd' } // Coast & Sky
                          : biomeIdx === 2
                            ? { fill: '#e0e7ff', stroke: '#a5b4fc', hill: '#c7d2fe' } // Alpine Peaks
                            : { fill: '#f3e8ff', stroke: '#d8b4fe', hill: '#e9d5ff' }; // Twilight Ridge
                    const sideX = sIdx % 2 === 0 ? 74 : PATH_W - 74;
                    const oppX = sIdx % 2 === 0 ? PATH_W - 72 : 72;
                    const midY = canvasH * 0.48;
                    const lowerY = canvasH * 0.78;
                    return (
                      <g pointerEvents="none">
                        {/* Soft pastel contour landform behind the S-curve */}
                        <ellipse
                          cx={CENTER_X}
                          cy={canvasH * 0.5}
                          rx={250}
                          ry={Math.max(120, canvasH * 0.42)}
                          fill={palette.fill}
                          fillOpacity={0.28}
                          stroke={palette.stroke}
                          strokeOpacity={0.36}
                          strokeWidth={1.2}
                          strokeDasharray="5 7"
                        />
                        {/* Open-pocket landscape landmark 1 (rolling hills / peaks) */}
                        <g transform={`translate(${sideX}, ${midY})`} opacity={0.55}>
                          <path
                            d="M -62 28 Q -28 -26 6 12 Q 32 -14 62 28 Z"
                            fill={palette.hill}
                            stroke={palette.stroke}
                            strokeWidth={1}
                          />
                          <path
                            d="M -38 28 Q -8 -4 26 28 Z"
                            fill={palette.fill}
                            opacity={0.85}
                          />
                          {biomeIdx === 0 && (
                            <g fill="#6ee7b7">
                              <polygon points="-24,18 -18,2 -12,18" />
                              <polygon points="24,22 29,9 34,22" />
                            </g>
                          )}
                          {biomeIdx === 1 && (
                            <g fill="none" stroke="#38bdf8" strokeWidth={1.5} strokeLinecap="round" opacity={0.65}>
                              <path d="M -34 38 Q -18 32 0 38 T 34 38" />
                              <path d="M -20 46 Q -6 41 10 46" />
                            </g>
                          )}
                          {biomeIdx === 2 && (
                            <g stroke="#818cf8" strokeWidth={1.5} fill="none">
                              <line x1="6" y1="-2" x2="6" y2="-18" />
                              <polygon points="6,-18 19,-13 6,-8" fill="#818cf8" opacity={0.75} />
                            </g>
                          )}
                          {biomeIdx === 3 && (
                            <g fill="#c084fc" opacity={0.75}>
                              <polygon points="-28,-14 -25,-8 -19,-5 -25,-2 -28,4 -31,-2 -37,-5 -31,-8" />
                              <polygon points="34,-18 36,-14 40,-12 36,-10 34,-6 32,-10 28,-12 32,-14" />
                            </g>
                          )}
                        </g>
                        {/* Open-pocket floating pastel mini cloud */}
                        <g transform={`translate(${oppX}, ${lowerY})`} opacity={0.72}>
                          <path
                            d="M -38 8 Q -38 -6 -22 -7 Q -14 -21 6 -19 Q 24 -18 28 -5 Q 42 -3 42 9 Q 42 18 28 18 L -26 18 Q -38 18 -38 8 Z"
                            fill="#ffffff"
                            stroke={palette.stroke}
                            strokeOpacity={0.3}
                            strokeWidth={1}
                          />
                        </g>
                      </g>
                    );
                  })()}

                  {/* Subtle chapter watermark behind the S-curve */}
                  <text
                    x={CENTER_X}
                    y={canvasH / 2}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="#94a3b8"
                    opacity={0.11}
                    fontSize={96}
                    fontWeight={900}
                    style={{ fontFamily: 'var(--font-mono)', userSelect: 'none' }}
                  >
                    {String(section.sectionNumber).padStart(2, '0')}
                  </text>

                  {points.slice(0, -1).map((p1, idx) => {
                    const p2 = points[idx + 1];
                    const midY = (p1.y + p2.y) / 2;
                    const d = `M ${p1.x.toFixed(1)} ${p1.y.toFixed(1)} C ${p1.x.toFixed(1)} ${midY.toFixed(1)}, ${p2.x.toFixed(1)} ${midY.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;

                    const c1 = clearedLevels.has(p1.level.levelNumber);
                    const c2 = clearedLevels.has(p2.level.levelNumber);
                    const isActiveNext = c1 && p2.level.levelNumber === currentActiveLevel;
                    const isBothCleared = c1 && c2;
                    const isEdgeHovered =
                      hoveredLevel &&
                      (hoveredLevel.level.levelNumber === p1.level.levelNumber ||
                        hoveredLevel.level.levelNumber === p2.level.levelNumber);

                    let stroke = '#94a3b8';
                    let strokeWidth = 2.8;
                    let opacity = 0.42;
                    let strokeDasharray: string | undefined = '7 8';
                    let animateFlow = false;

                    if (isBothCleared) {
                      stroke = '#059669';
                      strokeWidth = 4.4;
                      opacity = 0.94;
                      strokeDasharray = undefined;
                    } else if (isActiveNext) {
                      stroke = '#0ea5e9';
                      strokeWidth = 3.6;
                      opacity = 0.85;
                      strokeDasharray = '7 8';
                      animateFlow = true;
                    } else if (isEdgeHovered) {
                      stroke = '#0ea5e9';
                      strokeWidth = 3.2;
                      opacity = 0.65;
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
                          filter: isBothCleared
                            ? 'drop-shadow(0 0 5px rgba(5, 150, 105, 0.3))'
                            : undefined,
                          transition: 'stroke 0.2s ease, opacity 0.2s ease, stroke-width 0.2s ease',
                        }}
                      />
                    );
                  })}
                </svg>

                {/* Stage Circular Nodes */}
                {points.map((pt) => {
                  const { level, x, y, isBoss } = pt;
                  const isCleared = clearedLevels.has(level.levelNumber);
                  const isCurrent = !isCleared && level.levelNumber === currentActiveLevel;
                  const isLocked = !isLocalServer && !isCleared && !isCurrent;
                  const isHov = hoveredLevel?.level.levelNumber === level.levelNumber;
                  const hasConcept =
                    moduleId === 'py-basic' &&
                    Boolean(getConceptForLevel('python', level.levelNumber));

                  const r = isBoss ? 34 : isCurrent ? 33 : 28;
                  const diameter = r * 2;
                  const orbitSize = diameter + 20;
                  const orbitR = r + 7;

                  const leftPct = (x / PATH_W) * 100;

                  const accentColor = isCleared
                    ? '#059669'
                    : isCurrent
                      ? '#0ea5e9'
                      : isBoss
                        ? '#a855f7'
                        : '#64748b';

                  const btnBg = isCurrent
                    ? 'linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%)'
                    : isCleared
                      ? '#ecfdf5'
                      : isBoss && !isLocked
                        ? 'linear-gradient(135deg, #faf5ff 0%, #ffffff 100%)'
                        : '#ffffff';

                  const btnOpacity = isCleared || isCurrent || !isLocked ? 1 : isHov ? 0.85 : 0.54;
                  const shortLabel = getShortNodeLabel(level, isEn);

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
                      {/* Expanding Pulse Ring + Floating "HERE" Pin on Active Stage */}
                      {isCurrent && (
                        <>
                          <div
                            className="stage-pulse-ring"
                            style={{
                              position: 'absolute',
                              left: '50%',
                              top: '50%',
                              width: `${diameter + 14}px`,
                              height: `${diameter + 14}px`,
                              borderRadius: '999px',
                              border: '2.5px solid #0ea5e9',
                              pointerEvents: 'none',
                              zIndex: 0,
                            }}
                          />
                          {!isHov && (
                            <div
                              className="stage-player-pin"
                              style={{
                                position: 'absolute',
                                bottom: 'calc(100% + 10px)',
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
                                  background: 'linear-gradient(135deg, #0ea5e9, #2563eb)',
                                  color: '#ffffff',
                                  fontSize: '0.68rem',
                                  fontWeight: 900,
                                  whiteSpace: 'nowrap',
                                  border: '1.5px solid rgba(255, 255, 255, 0.92)',
                                  boxShadow: '0 6px 14px -3px rgba(37, 99, 235, 0.45)',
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
                                  borderTop: '5px solid #2563eb',
                                  marginTop: '-1px',
                                }}
                              />
                            </div>
                          )}
                        </>
                      )}

                      {/* Hover Rotating Orbit Ring */}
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
                            stroke={accentColor}
                            strokeWidth={2.4}
                            strokeDasharray="10 6 4 6"
                            strokeLinecap="round"
                            opacity={0.9}
                          />
                        </svg>
                      )}

                      {/* Stage Circle Button */}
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
                            isBoss,
                            isCleared,
                            isCurrent,
                            isLocked,
                            hasConcept,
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
                          opacity: btnOpacity,
                          borderRadius: '999px',
                          background: btnBg,
                          border: `${isCleared || isCurrent ? 3 : isBoss ? 2.5 : 2}px solid ${
                            isCurrent
                              ? '#ffffff'
                              : isCleared
                                ? '#059669'
                                : isBoss && !isLocked
                                  ? '#a855f7'
                                  : isLocked
                                    ? '#94a3b8'
                                    : '#0ea5e9'
                          }`,
                          boxSizing: 'border-box',
                          boxShadow: isCurrent
                            ? '0 0 0 4px rgba(14, 165, 233, 0.25), 0 10px 24px -4px rgba(37, 99, 235, 0.45)'
                            : isCleared
                              ? '0 0 0 4px rgba(16, 185, 129, 0.16), 0 8px 20px -4px rgba(5, 150, 105, 0.35)'
                              : isBoss && !isLocked
                                ? '0 8px 18px -4px rgba(168, 85, 247, 0.28)'
                                : '0 4px 12px -2px rgba(15, 23, 42, 0.1)',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: isLocked ? 'not-allowed' : 'pointer',
                          padding: 0,
                          filter: isLocked ? 'grayscale(0.9)' : 'none',
                          zIndex: 2,
                        }}
                      >
                        {isCurrent ? (
                          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', lineHeight: 1 }}>
                            <Play size={14} color="#ffffff" fill="#ffffff" style={{ marginBottom: '2px', marginLeft: '2px' }} />
                            <span
                              style={{
                                fontFamily: 'var(--font-mono)',
                                fontSize: '0.78rem',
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
                              color={isCleared ? '#059669' : isLocked ? '#64748b' : '#9333ea'}
                              style={{ marginBottom: '2px' }}
                            />
                            <span
                              style={{
                                fontFamily: 'var(--font-mono)',
                                fontSize: '0.78rem',
                                fontWeight: 900,
                                color: isCleared ? '#065f46' : isLocked ? '#475569' : '#6b21a8',
                              }}
                            >
                              {String(level.levelNumber).padStart(2, '0')}
                            </span>
                          </div>
                        ) : (
                          <span
                            style={{
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.94rem',
                              fontWeight: 900,
                              color: isCleared ? '#065f46' : isLocked ? '#475569' : '#0f172a',
                            }}
                          >
                            {String(level.levelNumber).padStart(2, '0')}
                          </span>
                        )}

                        {/* Top-Right Golden Crown for Cleared Stage */}
                        {isCleared && (
                          <span
                            style={{
                              position: 'absolute',
                              right: '-4px',
                              top: '-4px',
                              width: '20px',
                              height: '20px',
                              borderRadius: '999px',
                              background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                              border: '2px solid #ffffff',
                              color: '#ffffff',
                              boxShadow: '0 3px 10px rgba(245, 158, 11, 0.45)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              zIndex: 4,
                            }}
                          >
                            <Crown size={10} strokeWidth={2.6} />
                          </span>
                        )}

                        {/* Bottom-Right Lock Mini Badge */}
                        {isLocked && (
                          <span
                            style={{
                              position: 'absolute',
                              right: '-2px',
                              bottom: '-2px',
                              width: '17px',
                              height: '17px',
                              borderRadius: '999px',
                              background: '#f1f5f9',
                              border: '1.5px solid #ffffff',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              zIndex: 4,
                            }}
                          >
                            <Lock size={9} color="#64748b" />
                          </span>
                        )}

                        {/* Bottom-Left Concept Animation Indicator */}
                        {hasConcept && (
                          <span
                            title={isEn ? 'Concept animation included' : '개념 애니메이션 포함'}
                            style={{
                              position: 'absolute',
                              left: '-4px',
                              bottom: '-2px',
                              width: '19px',
                              height: '19px',
                              borderRadius: '999px',
                              background: isLocked ? '#f1f5f9' : '#ccfbf1',
                              border: '1.5px solid #ffffff',
                              color: isLocked ? '#64748b' : '#0d9488',
                              boxShadow: '0 2px 6px rgba(15, 23, 42, 0.12)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              zIndex: 4,
                            }}
                          >
                            <Clapperboard size={10} />
                          </span>
                        )}
                      </button>

                      {/* Always-Crisp Dark Label Underneath Stage Circle */}
                      <div
                        style={{
                          position: 'absolute',
                          top: 'calc(100% + 6px)',
                          left: '50%',
                          transform: 'translateX(-50%)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          padding: '2px 8px',
                          borderRadius: '6px',
                          background: 'rgba(246, 250, 253, 0.94)',
                          border: isCurrent
                            ? '1px solid #bae6fd'
                            : isBoss && !isLocked
                              ? '1px solid #e9d5ff'
                              : '1px solid rgba(203, 213, 225, 0.55)',
                          color: isCleared ? '#065f46' : isCurrent ? '#0369a1' : '#1e293b',
                          fontSize: '0.74rem',
                          fontWeight: isCurrent || isCleared || isBoss ? 800 : 700,
                          whiteSpace: 'nowrap',
                          maxWidth: '185px',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          pointerEvents: 'none',
                        }}
                      >
                        {isBoss && (
                          <span style={{ color: '#9333ea', fontSize: '0.66rem', fontWeight: 900 }}>
                            BOSS
                          </span>
                        )}
                        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{shortLabel}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Whisper-Quiet Right-Edge Chapter Quick-Jump Rail (for courses with 4+ chapters) */}
      {sections.length >= 4 && (
        <div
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
            background: 'rgba(255, 255, 255, 0.88)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            border: '1px solid rgba(203, 213, 225, 0.9)',
            boxShadow: '0 8px 22px -6px rgba(15, 23, 42, 0.12)',
            maxHeight: '72vh',
            overflowY: 'auto',
            scrollbarWidth: 'none',
          }}
        >
          {sections.map((sec) => {
            const done = sec.levels.every((l) => clearedLevels.has(l.levelNumber));
            const active = sec.levels.some((l) => l.levelNumber === currentActiveLevel);
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToSection(sec.id)}
                title={`${String(sec.sectionNumber).padStart(2, '0')} · ${isEn ? sec.title_en : sec.title_ko}`}
                style={{
                  width: '28px',
                  height: '24px',
                  borderRadius: '999px',
                  border: 'none',
                  background: active ? '#0ea5e9' : done ? '#d1fae5' : 'transparent',
                  color: active ? '#ffffff' : done ? '#059669' : '#475569',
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

      {/* Centered-Above Translucent Hover Stage Info Card */}
      {hoveredLevel && hoverAnchor && (
        <div
          style={{
            position: 'fixed',
            left: `${hoverCardPos.left}px`,
            top: `${hoverCardPos.top}px`,
            transform: hoverCardPos.transform,
            width: 'min(420px, calc(100vw - 24px))',
            borderRadius: '16px',
            background: 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            border: `1.5px solid ${
              hoveredLevel.isCleared
                ? 'rgba(16, 185, 129, 0.55)'
                : hoveredLevel.isCurrent
                  ? 'rgba(14, 165, 233, 0.65)'
                  : 'rgba(203, 213, 225, 0.9)'
            }`,
            boxShadow: '0 14px 32px -8px rgba(15, 23, 42, 0.2)',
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
                  background: hoveredLevel.isCurrent
                    ? '#0ea5e9'
                    : hoveredLevel.isCleared
                      ? '#dcfce7'
                      : '#f1f5f9',
                  color: hoveredLevel.isCurrent
                    ? '#ffffff'
                    : hoveredLevel.isCleared
                      ? '#059669'
                      : '#334155',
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
                    background: '#f3e8ff',
                    color: '#7e22ce',
                    fontSize: '0.7rem',
                    fontWeight: 900,
                  }}
                >
                  🏆 {isEn ? 'BOSS' : '종합'}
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
                    background: '#ccfbf1',
                    color: '#0f766e',
                    fontSize: '0.7rem',
                    fontWeight: 800,
                  }}
                >
                  <Clapperboard size={11} />
                  {isEn ? 'Concept' : '개념'}
                </span>
              )}
            </div>

            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '3px',
                fontSize: '0.74rem',
                fontWeight: 800,
                color: hoveredLevel.isCleared
                  ? '#059669'
                  : hoveredLevel.isCurrent
                    ? '#0284c7'
                    : hoveredLevel.isLocked
                      ? '#64748b'
                      : '#334155',
              }}
            >
              {hoveredLevel.isCleared ? (
                <>
                  <CheckCircle2 size={13} />
                  {isEn ? 'Cleared' : '완료'}
                </>
              ) : hoveredLevel.isCurrent ? (
                <>
                  <Play size={12} fill="#0284c7" />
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
              color: '#0f172a',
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
                    background: '#f1f5f9',
                    border: '1px solid #e2e8f0',
                    color: '#334155',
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
            background: '#0f172a',
            color: '#ffffff',
            fontSize: '0.8rem',
            fontWeight: 700,
            boxShadow: '0 10px 24px rgba(15, 23, 42, 0.28)',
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
