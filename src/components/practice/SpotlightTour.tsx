'use client';

import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  ArrowRight,
  Box,
  Keyboard,
  Target,
  PlayCircle,
} from 'lucide-react';
import { createMotionSfx } from './concepts/motionSfx';

interface SpotlightTourProps {
  isOpen: boolean;
  onClose: () => void;
  language: 'ko' | 'en';
  storageKey?: string;
  onStepChange?: (stepIndex: number) => void;
  onRunTriggerChange?: (triggered: boolean) => void;
}

interface GuideRects {
  mission: DOMRect | null;
  toolbox: DOMRect | null;
  canvas: DOMRect | null;
  runBtn: DOMRect | null;
  terminal: DOMRect | null;
  viewportW: number;
  viewportH: number;
}

const EMPTY_RECTS: GuideRects = {
  mission: null,
  toolbox: null,
  canvas: null,
  runBtn: null,
  terminal: null,
  viewportW: 1280,
  viewportH: 720,
};

// 4 guided steps (single playthrough, no auto-loop):
// 0 (3.0s): Mission goal check
// 1 (4.0s): Block Mode — type inside the block slot
// 2 (4.0s): Typing Mode — type code directly
// 3 (3.8s): Click Run button & check terminal output
const STEP_DURS: [number, number, number, number] = [3000, 4000, 4000, 3800];
const TOTAL_MS = STEP_DURS[0] + STEP_DURS[1] + STEP_DURS[2] + STEP_DURS[3];

const STEP_ACCENTS = ['#38bdf8', '#a855f7', '#0ea5e9', '#10b981'] as const;

export default function SpotlightTour({
  isOpen,
  onClose,
  language,
  storageKey = 'typingcode_tour_seen_v3_guest',
  onStepChange,
  onRunTriggerChange,
}: SpotlightTourProps) {
  const isEn = language === 'en';
  const sfx = useMemo(() => createMotionSfx(true), []);

  const [rects, setRects] = useState<GuideRects>(EMPTY_RECTS);
  const [playing, setPlaying] = useState(true);
  const [isFinished, setIsFinished] = useState(false);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [stepCycleKey, setStepCycleKey] = useState(0);

  const elapsedRef = useRef(0);
  const lastCommitMsRef = useRef(0);
  const prevStepIdxRef = useRef(0);
  const prevRunClickedRef = useRef(false);
  const playingRef = useRef(true);
  const finishedRef = useRef(false);
  const lastTsRef = useRef(0);
  const lastSoundStepRef = useRef(-1);
  const progressFillRefs = useRef<(HTMLDivElement | null)[]>([]);

  const syncProgressBars = useCallback((ms: number) => {
    let acc = 0;
    for (let idx = 0; idx < STEP_DURS.length; idx++) {
      const dur = STEP_DURS[idx];
      const ratio = Math.max(0, Math.min(1, (ms - acc) / dur));
      const el = progressFillRefs.current[idx];
      if (el) {
        el.style.transform = `scaleX(${ratio})`;
      }
      acc += dur;
    }
  }, []);

  const getStepInfo = useCallback((ms: number) => {
    let acc = 0;
    for (let i = 0; i < STEP_DURS.length; i++) {
      if (ms < acc + STEP_DURS[i]) {
        return { index: i, localMs: ms - acc, duration: STEP_DURS[i] };
      }
      acc += STEP_DURS[i];
    }
    return {
      index: STEP_DURS.length - 1,
      localMs: STEP_DURS[STEP_DURS.length - 1],
      duration: STEP_DURS[STEP_DURS.length - 1],
    };
  }, []);

  const measureRegions = useCallback(() => {
    if (!isOpen || typeof document === 'undefined') return;
    const getRect = (id: string) => document.getElementById(id)?.getBoundingClientRect() ?? null;
    setRects({
      mission: getRect('tour-col-mission'),
      toolbox: getRect('tour-col-toolbox'),
      canvas: getRect('tour-col-canvas'),
      runBtn: getRect('tour-run-btn'),
      terminal: getRect('tour-terminal-console'),
      viewportW: window.innerWidth,
      viewportH: window.innerHeight,
    });
  }, [isOpen]);

  // Clean up Web Audio on unmount
  useEffect(() => {
    return () => {
      sfx.dispose();
    };
  }, [sfx]);

  // Resume AudioContext if suspended on first gesture while guide is open
  useEffect(() => {
    if (!isOpen || !sfxEnabled) return;
    const resume = () => {
      if (sfx.isEnabled()) sfx.unlock();
    };
    window.addEventListener('pointerdown', resume, { passive: true });
    window.addEventListener('keydown', resume, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', resume);
      window.removeEventListener('keydown', resume);
    };
  }, [isOpen, sfxEnabled, sfx]);

  // Measure live DOM targets whenever open or resized
  useEffect(() => {
    if (!isOpen) return;
    measureRegions();
    const rafId = requestAnimationFrame(measureRegions);
    const timerId = window.setTimeout(measureRegions, 90);
    window.addEventListener('resize', measureRegions);
    window.addEventListener('scroll', measureRegions, true);

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(measureRegions);
      ro.observe(document.body);
    }
    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(timerId);
      window.removeEventListener('resize', measureRegions);
      window.removeEventListener('scroll', measureRegions, true);
      ro?.disconnect();
    };
  }, [isOpen, measureRegions]);

  // Reset timeline on open
  useEffect(() => {
    if (!isOpen) return;
    elapsedRef.current = 0;
    lastCommitMsRef.current = 0;
    prevStepIdxRef.current = 0;
    prevRunClickedRef.current = false;
    playingRef.current = true;
    finishedRef.current = false;
    lastSoundStepRef.current = -1;
    syncProgressBars(0);
    setElapsedMs(0);
    setPlaying(true);
    setIsFinished(false);
    setStepCycleKey((k) => k + 1);
  }, [isOpen, syncProgressBars]);

  const handleFinish = useCallback(() => {
    try {
      localStorage.setItem(storageKey, 'true');
    } catch {}
    onClose();
  }, [storageKey, onClose]);

  // 60fps progress bar transform + throttled React timeline sync
  useEffect(() => {
    if (!isOpen) return;
    let rafId = 0;
    lastTsRef.current = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(60, now - lastTsRef.current);
      lastTsRef.current = now;

      if (playingRef.current && !finishedRef.current) {
        const next = elapsedRef.current + dt;
        if (next >= TOTAL_MS) {
          elapsedRef.current = TOTAL_MS;
          lastCommitMsRef.current = TOTAL_MS;
          playingRef.current = false;
          finishedRef.current = true;
          syncProgressBars(TOTAL_MS);
          setElapsedMs(TOTAL_MS);
          setPlaying(false);
          setIsFinished(true);
          sfx.ding([523, 659, 784, 1046]);
        } else {
          elapsedRef.current = next;
          syncProgressBars(next);
          const info = getStepInfo(next);
          const nextRunClicked = info.index === 3 && info.localMs >= 850;
          const stateChanged =
            info.index !== prevStepIdxRef.current || nextRunClicked !== prevRunClickedRef.current;
          if (stateChanged || next - lastCommitMsRef.current >= 100) {
            prevStepIdxRef.current = info.index;
            prevRunClickedRef.current = nextRunClicked;
            lastCommitMsRef.current = next;
            setElapsedMs(next);
          }
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isOpen, sfx, getStepInfo, syncProgressBars]);

  // Notify parent when active guide step or Run trigger state changes
  const { index: stepIndex, localMs } = getStepInfo(elapsedMs);
  const runClicked = stepIndex === 3 && localMs >= 850;

  useEffect(() => {
    if (!isOpen) return;
    onStepChange?.(stepIndex);
  }, [isOpen, stepIndex, onStepChange]);

  useEffect(() => {
    if (!isOpen) return;
    onRunTriggerChange?.(runClicked);
  }, [isOpen, runClicked, onRunTriggerChange]);

  // Step transition SFX
  useEffect(() => {
    if (!isOpen) return;
    if (lastSoundStepRef.current === stepIndex) return;
    lastSoundStepRef.current = stepIndex;

    if (stepIndex === 0) {
      sfx.pop(500, 0.04);
    } else if (stepIndex === 1) {
      sfx.whoosh();
      const t1 = window.setTimeout(() => sfx.pop(600), 650);
      const t2 = window.setTimeout(() => sfx.pop(680), 1150);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
      };
    } else if (stepIndex === 2) {
      sfx.whoosh();
      const t1 = window.setTimeout(() => sfx.pop(560), 550);
      const t2 = window.setTimeout(() => sfx.pop(640), 1050);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
      };
    } else if (stepIndex === 3) {
      sfx.whoosh();
      const t = window.setTimeout(() => sfx.ding([587, 880]), 850);
      return () => window.clearTimeout(t);
    }
  }, [isOpen, stepIndex, stepCycleKey, sfx]);

  // Keyboard shortcuts (Space to pause/replay; Enter finishes only after animation completes)
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && finishedRef.current) {
        e.preventDefault();
        e.stopPropagation();
        handleFinish();
      } else if (e.key === ' ') {
        e.preventDefault();
        e.stopPropagation();
        if (finishedRef.current) {
          elapsedRef.current = 0;
          lastCommitMsRef.current = 0;
          prevStepIdxRef.current = 0;
          prevRunClickedRef.current = false;
          finishedRef.current = false;
          playingRef.current = true;
          lastSoundStepRef.current = -1;
          syncProgressBars(0);
          setIsFinished(false);
          setPlaying(true);
          setElapsedMs(0);
          setStepCycleKey((k) => k + 1);
        } else {
          playingRef.current = !playingRef.current;
          setPlaying(playingRef.current);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [isOpen, handleFinish]);

  if (!isOpen) return null;

  // Compute spotlight cutout rectangle for each step over the REAL UI
  const getSpotlightBox = (): { x: number; y: number; w: number; h: number } => {
    const pad = 6;
    if (stepIndex === 0 && rects.mission) {
      return {
        x: Math.max(4, rects.mission.left - pad),
        y: Math.max(4, rects.mission.top - pad),
        w: rects.mission.width + pad * 2,
        h: rects.mission.height + pad * 2,
      };
    }
    if (stepIndex === 1 && rects.canvas) {
      const left = rects.toolbox ? rects.toolbox.left : rects.canvas.left;
      const right = rects.canvas.right;
      const top = rects.canvas.top;
      const bottom = rects.canvas.bottom;
      return {
        x: Math.max(4, left - pad),
        y: Math.max(4, top - pad),
        w: right - left + pad * 2,
        h: bottom - top + pad * 2,
      };
    }
    if (stepIndex === 2 && rects.canvas) {
      return {
        x: Math.max(4, rects.canvas.left - pad),
        y: Math.max(4, rects.canvas.top - pad),
        w: rects.canvas.width + pad * 2,
        h: rects.canvas.height + pad * 2,
      };
    }
    if (stepIndex === 3 && rects.terminal) {
      return {
        x: Math.max(4, rects.terminal.left - pad),
        y: Math.max(4, rects.terminal.top - pad),
        w: rects.terminal.width + pad * 2,
        h: rects.terminal.height + pad * 2,
      };
    }
    return {
      x: rects.viewportW * 0.15,
      y: rects.viewportH * 0.15,
      w: rects.viewportW * 0.7,
      h: rects.viewportH * 0.6,
    };
  };

  const spot = getSpotlightBox();
  const accent = STEP_ACCENTS[stepIndex];

  // Compute smooth target position for the gliding Mascot + Speech Card
  const cardW = 390;
  const cardH = 190;
  const clampX = (raw: number) => Math.max(20, Math.min(rects.viewportW - cardW - 20, raw));
  const clampY = (raw: number) => Math.max(66, Math.min(rects.viewportH - cardH - 96, raw));

  let mascotX = clampX(rects.viewportW * 0.5 - cardW * 0.5);
  let mascotY = clampY(rects.viewportH * 0.4);

  if (stepIndex === 0 && rects.mission) {
    mascotX = clampX(rects.mission.left + rects.mission.width * 0.5 - cardW * 0.5);
    mascotY = clampY(rects.mission.bottom + 24);
  } else if (stepIndex === 1 && rects.canvas) {
    mascotX = clampX(rects.canvas.left + Math.min(40, rects.canvas.width * 0.08));
    mascotY = clampY(rects.canvas.top + rects.canvas.height * 0.28);
  } else if (stepIndex === 2 && rects.canvas) {
    mascotX = clampX(rects.canvas.left + rects.canvas.width * 0.5 - cardW * 0.5);
    mascotY = clampY(rects.canvas.top + rects.canvas.height * 0.3);
  } else if (stepIndex === 3 && rects.terminal) {
    // Position mascot cleanly to the right of the terminal & Run button
    mascotX = clampX(rects.terminal.right + 28);
    mascotY = clampY(rects.terminal.top + 36);
  }

  // Animated progressive text for Block Mode (Step 1) & Typing Mode (Step 2)
  const blockTextFull = '10';
  const blockChars =
    stepIndex === 1
      ? Math.max(0, Math.min(blockTextFull.length, Math.floor((localMs - 700) / 360)))
      : blockTextFull.length;
  const blockTyped = blockTextFull.slice(0, blockChars);

  const typingTextFull = 'print(10)';
  const typingChars =
    stepIndex === 2
      ? Math.max(0, Math.min(typingTextFull.length, Math.floor((localMs - 480) / 180)))
      : typingTextFull.length;
  const typingTyped = typingTextFull.slice(0, typingChars);

  const mascotImgSrc =
    stepIndex === 3 || (stepIndex === 1 && blockChars >= blockTextFull.length) || (stepIndex === 2 && typingChars >= typingTextFull.length)
      ? '/mascot/pc-happy.jpg'
      : '/mascot/pc-neutral.jpg';

  const handleTogglePlay = () => {
    if (finishedRef.current) {
      handleReplay();
      return;
    }
    playingRef.current = !playingRef.current;
    setPlaying(playingRef.current);
    lastTsRef.current = performance.now();
  };

  const handleReplay = () => {
    elapsedRef.current = 0;
    lastCommitMsRef.current = 0;
    prevStepIdxRef.current = 0;
    prevRunClickedRef.current = false;
    finishedRef.current = false;
    playingRef.current = true;
    lastSoundStepRef.current = -1;
    syncProgressBars(0);
    setIsFinished(false);
    setPlaying(true);
    setElapsedMs(0);
    setStepCycleKey((k) => k + 1);
  };

  const handleToggleSfx = () => {
    const next = !sfxEnabled;
    setSfxEnabled(next);
    sfx.setEnabled(next);
    if (next) sfx.ding([659, 880]);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isEn ? 'Animated Screen Guide' : '화면 가이드 애니메이션'}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10030,
        userSelect: 'none',
        overflow: 'hidden',
      }}
    >
      {/* 1. Full-Screen Dimmer with Smooth Animated Cutout over the REAL Practice Screen */}
      <svg
        width="100%"
        height="100%"
        style={{ position: 'fixed', inset: 0, pointerEvents: 'none' }}
      >
        <defs>
          <mask id="tc-guide-cutout-mask">
            <rect width="100%" height="100%" fill="white" />
            <rect
              x={spot.x}
              y={spot.y}
              width={Math.max(0, spot.w)}
              height={Math.max(0, spot.h)}
              rx={16}
              ry={16}
              fill="black"
              style={{
                transition: 'all 0.52s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            />
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="rgba(2, 6, 23, 0.72)"
          mask="url(#tc-guide-cutout-mask)"
        />
      </svg>

      {/* 2. Glowing Animated Spotlight Border Frame around the REAL Active UI Area */}
      <div
        style={{
          position: 'fixed',
          left: spot.x,
          top: spot.y,
          width: Math.max(0, spot.w),
          height: Math.max(0, spot.h),
          borderRadius: '16px',
          border: `3px solid ${accent}`,
          boxShadow: `0 0 0 4px rgba(255,255,255,0.08), 0 0 34px ${accent}66`,
          pointerEvents: 'none',
          transition: 'all 0.52s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      />

      {/* 3. Direct Pulsing Click Beacon on the REAL [▶ 실행] Button during Step 3 */}
      {stepIndex === 3 && rects.runBtn && (
        <div
          style={{
            position: 'fixed',
            left: rects.runBtn.left - 6,
            top: rects.runBtn.top - 6,
            width: rects.runBtn.width + 12,
            height: rects.runBtn.height + 12,
            pointerEvents: 'none',
            zIndex: 10035,
          }}
        >
          <div
            className="cm-run-ping"
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '10px',
              border: '3px solid #34d399',
              background: 'rgba(16, 185, 129, 0.25)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '10px',
              border: '2.5px solid #34d399',
              boxShadow: '0 0 18px rgba(16, 185, 129, 0.85)',
            }}
          />
        </div>
      )}

      {/* 4. Top-Right Minimal Floating Header (SFX Toggle only — no skip) */}
      <div
        style={{
          position: 'fixed',
          top: '12px',
          right: '16px',
          zIndex: 10045,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <button
          type="button"
          onClick={handleToggleSfx}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            padding: '6px 12px',
            borderRadius: '999px',
            background: 'rgba(15, 23, 42, 0.88)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            color: '#ffffff',
            fontSize: '0.75rem',
            fontWeight: 800,
            cursor: 'pointer',
          }}
        >
          {sfxEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
          <span>{sfxEnabled ? (isEn ? 'SFX ON' : '효과음 ON') : isEn ? 'Sound Off' : '소리 꺼짐'}</span>
        </button>
      </div>

      {/* 5. Gliding 3D Computer Mascot + Interactive Mini-Demo Callout */}
      <div
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          width: `${cardW}px`,
          transform: `translate3d(${Math.round(mascotX)}px, ${Math.round(mascotY)}px, 0)`,
          transition: 'transform 0.62s cubic-bezier(0.34, 1.28, 0.64, 1)',
          zIndex: 10040,
          display: 'flex',
          alignItems: 'flex-start',
          gap: '14px',
          pointerEvents: 'none',
        }}
      >
        {/* 3D Computer Mascot Avatar */}
        <div
          key={`guide-mascot-${stepIndex}-${stepCycleKey}`}
          className="cm-mascot-float"
          style={{ flexShrink: 0, position: 'relative' }}
        >
          <div
            className="cm-bubble-pop"
            style={{
              width: '84px',
              height: '84px',
              borderRadius: '999px',
              overflow: 'hidden',
              border: `4px solid ${accent}`,
              background: '#b8ebe4',
              boxShadow: `0 14px 30px rgba(0, 0, 0, 0.5), 0 0 22px ${accent}55`,
            }}
          >
            <img
              src={mascotImgSrc}
              alt="TypingCode Mascot"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transform: 'scale(1.22)',
              }}
            />
          </div>
          <span
            style={{
              position: 'absolute',
              bottom: '-4px',
              right: '-4px',
              width: '28px',
              height: '28px',
              borderRadius: '999px',
              background: accent,
              color: '#0f172a',
              fontWeight: 900,
              fontSize: '0.82rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '2.5px solid #0f172a',
              boxShadow: '0 4px 10px rgba(0,0,0,0.35)',
            }}
          >
            {stepIndex + 1}
          </span>
        </div>

        {/* High-Contrast Speech Bubble + Live Animated Mini Visual */}
        <div
          key={`guide-card-${stepIndex}-${stepCycleKey}`}
          className="cm-card-rise"
          style={{
            flex: 1,
            background: 'rgba(15, 23, 42, 0.96)',
            border: `2px solid ${accent}`,
            borderRadius: '18px',
            padding: '14px 16px',
            boxShadow: '0 20px 44px rgba(0, 0, 0, 0.62)',
            color: '#f8fafc',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          {/* Step 0: Mission Check */}
          {stepIndex === 0 && (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                <Target size={16} color="#38bdf8" />
                <span style={{ fontSize: '0.92rem', fontWeight: 900, color: '#ffffff' }}>
                  {isEn ? 'Check the Goal' : '목표 먼저 확인!'}
                </span>
              </div>
              <p style={{ margin: 0, fontSize: '0.84rem', fontWeight: 700, color: '#cbd5e1', lineHeight: 1.45 }}>
                {isEn
                  ? 'Read what to print at the top bar.'
                  : '상단에서 무엇을 출력할지 확인해요.'}
              </p>
            </>
          )}

          {/* Step 1: Block Mode — Type inside block slot */}
          {stepIndex === 1 && (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                <Box size={16} color="#c084fc" />
                <span style={{ fontSize: '0.92rem', fontWeight: 900, color: '#ffffff' }}>
                  {isEn ? 'Block Mode: Fill the Slot' : '블록 모드 · 빈 칸 입력'}
                </span>
              </div>
              {/* Live Mini Block Animation */}
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 12px',
                  borderRadius: '11px',
                  background: 'linear-gradient(135deg, #2563eb 0%, #3b82f6 100%)',
                  boxShadow: '0 6px 16px rgba(37, 99, 235, 0.45)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.92rem',
                  fontWeight: 900,
                  color: '#ffffff',
                  alignSelf: 'flex-start',
                }}
              >
                <span>print(</span>
                <span
                  style={{
                    minWidth: '82px',
                    padding: '2px 8px',
                    borderRadius: '6px',
                    background: '#ffffff',
                    color: '#1e293b',
                    boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.2)',
                    display: 'inline-flex',
                    alignItems: 'center',
                  }}
                >
                  <span>{blockTyped}</span>
                  <span style={{ color: '#0284c7', marginLeft: '1px' }}>|</span>
                </span>
                <span>)</span>
              </div>
              <p style={{ margin: 0, fontSize: '0.8rem', fontWeight: 700, color: '#cbd5e1' }}>
                {isEn
                  ? 'Type inside the block slot, then press Run!'
                  : '블록 안쪽 칸에 글자를 입력하고 ▶ 실행!'}
              </p>
            </>
          )}

          {/* Step 2: Typing Mode — Type directly */}
          {stepIndex === 2 && (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                <Keyboard size={16} color="#38bdf8" />
                <span style={{ fontSize: '0.92rem', fontWeight: 900, color: '#ffffff' }}>
                  {isEn ? 'Typing Mode: Write Code' : '타이핑 모드 · 직접 입력'}
                </span>
              </div>
              {/* Live Mini Editor Typing Animation */}
              <div
                style={{
                  padding: '9px 12px',
                  borderRadius: '10px',
                  background: '#0b1220',
                  border: '1.5px solid rgba(56, 189, 248, 0.45)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.92rem',
                  fontWeight: 800,
                  color: '#7dd3fc',
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <span style={{ color: '#475569', marginRight: '10px', fontSize: '0.78rem' }}>1</span>
                <span>{typingTyped}</span>
                <span
                  style={{
                    display: 'inline-block',
                    width: '2px',
                    height: '16px',
                    background: '#38bdf8',
                    marginLeft: '2px',
                  }}
                />
              </div>
              <p style={{ margin: 0, fontSize: '0.8rem', fontWeight: 700, color: '#cbd5e1' }}>
                {isEn
                  ? 'Type the code directly, then press Run!'
                  : '직접 코드를 타이핑한 뒤 ▶ 실행!'}
              </p>
            </>
          )}

          {/* Step 3: Click Run Button or Ctrl + Enter Shortcut */}
          {stepIndex === 3 && (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                <PlayCircle size={16} color="#34d399" />
                <span style={{ fontSize: '0.92rem', fontWeight: 900, color: '#ffffff' }}>
                  {isEn ? 'Run Code & Shortcut!' : '▶ 실행 & 단축키!'}
                </span>
              </div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  flexWrap: 'wrap',
                }}
              >
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '5px 10px',
                    borderRadius: '8px',
                    background: runClicked ? '#10b981' : 'rgba(16, 185, 129, 0.25)',
                    border: '1.5px solid #34d399',
                    color: '#ffffff',
                    fontSize: '0.78rem',
                    fontWeight: 900,
                    transform: runClicked ? 'scale(0.95)' : 'scale(1)',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <Play size={12} fill="currentColor" />
                  <span>{isEn ? 'Run' : '실행'}</span>
                </span>
                <span style={{ color: '#64748b', fontSize: '0.74rem', fontWeight: 800 }}>
                  {isEn ? 'or' : '또는'}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <kbd
                    style={{
                      padding: '4px 8px',
                      borderRadius: '7px',
                      background: '#1e293b',
                      border: '1.5px solid #38bdf8',
                      boxShadow: '0 2px 0 #0f172a',
                      color: '#7dd3fc',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.76rem',
                      fontWeight: 900,
                    }}
                  >
                    Ctrl
                  </kbd>
                  <span style={{ color: '#94a3b8', fontWeight: 900, fontSize: '0.76rem' }}>+</span>
                  <kbd
                    style={{
                      padding: '4px 8px',
                      borderRadius: '7px',
                      background: '#1e293b',
                      border: '1.5px solid #38bdf8',
                      boxShadow: '0 2px 0 #0f172a',
                      color: '#7dd3fc',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.76rem',
                      fontWeight: 900,
                    }}
                  >
                    Enter
                  </kbd>
                </span>
              </div>
              <p style={{ margin: 0, fontSize: '0.8rem', fontWeight: 700, color: '#cbd5e1' }}>
                {isEn
                  ? 'Press Ctrl + Enter anytime to run and see output in the terminal!'
                  : 'Ctrl + Enter 단축키로도 바로 실행할 수 있어요!'}
              </p>
            </>
          )}
        </div>
      </div>

      {/* 6. Bottom Floating Glassmorphic Timeline & Animated Practice CTA */}
      <div
        style={{
          position: 'fixed',
          left: '50%',
          bottom: '20px',
          transform: 'translateX(-50%)',
          width: 'min(640px, calc(100vw - 32px))',
          background: 'rgba(15, 23, 42, 0.94)',
          border: '1px solid rgba(255, 255, 255, 0.16)',
          borderRadius: '18px',
          padding: '10px 14px 12px',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.65)',
          zIndex: 10045,
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        {/* 4-Segment Progress Bar */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' }}>
          {STEP_DURS.map((dur, idx) => {
            let start = 0;
            for (let i = 0; i < idx; i++) start += STEP_DURS[i];
            const ratio = Math.max(0, Math.min(1, (elapsedMs - start) / dur));
            return (
              <div
                key={idx}
                style={{
                  height: '6px',
                  borderRadius: '999px',
                  background: 'rgba(255, 255, 255, 0.14)',
                  overflow: 'hidden',
                }}
              >
                <div
                  ref={(el) => {
                    progressFillRefs.current[idx] = el;
                  }}
                  style={{
                    height: '100%',
                    width: '100%',
                    transformOrigin: 'left center',
                    transform: `scaleX(${ratio})`,
                    willChange: 'transform',
                    borderRadius: '999px',
                    background: STEP_ACCENTS[idx],
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Bottom Controls Row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px', minHeight: '42px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              type="button"
              onClick={handleTogglePlay}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '6px 11px',
                borderRadius: '9px',
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                color: '#e2e8f0',
                fontSize: '0.76rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              {playing ? <Pause size={13} /> : <Play size={13} />}
              <span>{playing ? (isEn ? 'Pause' : '일시정지') : isEn ? 'Play' : '재생'}</span>
            </button>

            <button
              type="button"
              onClick={handleReplay}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '6px 10px',
                borderRadius: '9px',
                background: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#cbd5e1',
                fontSize: '0.76rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              <RotateCcw size={13} />
              <span>{isEn ? 'Replay' : '처음부터'}</span>
            </button>
          </div>

          {isFinished ? (
            <button
              type="button"
              onClick={handleFinish}
              className="cm-cta-enter"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                padding: '9px 20px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #10b981 0%, #0d9488 52%, #0284c7 100%)',
                border: '1.5px solid rgba(167, 243, 208, 0.75)',
                color: '#ffffff',
                fontSize: '0.88rem',
                fontWeight: 900,
                cursor: 'pointer',
              }}
            >
              <span>{isEn ? 'Start Practice' : '연습하기'}</span>
              <ArrowRight size={16} className="cm-arrow-nudge" />
            </button>
          ) : (
            <span
              style={{
                fontSize: '0.74rem',
                fontWeight: 700,
                color: '#64748b',
                fontFamily: 'var(--font-mono)',
              }}
            >
              {stepIndex + 1} / {STEP_DURS.length}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
