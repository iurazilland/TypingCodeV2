'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, X, ArrowRight } from 'lucide-react';
import { createMotionSfx } from './concepts/motionSfx';
import { PrintConceptScene } from './concepts/PrintConceptScene';
import type { ConceptConfig, ConceptSceneState, MascotMood } from './concepts/registry';

interface ConceptMotionModalProps {
  isOpen: boolean;
  concept: ConceptConfig | null;
  isEn: boolean;
  onClose: () => void;
  finishLabelKo?: string;
  finishLabelEn?: string;
}

const MASCOT_SRC: Record<MascotMood, string> = {
  happy: '/mascot/pc-happy.jpg',
  neutral: '/mascot/pc-neutral.jpg',
  tired: '/mascot/pc-tired.jpg',
};

export function ConceptMotionModal({
  isOpen,
  concept,
  isEn,
  onClose,
  finishLabelKo,
  finishLabelEn,
}: ConceptMotionModalProps) {
  const sfx = useMemo(() => createMotionSfx(true), []);
  const [playing, setPlaying] = useState(true);
  const [isFinished, setIsFinished] = useState(false);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [sceneCycleKey, setSceneCycleKey] = useState(0);
  const [sceneMeta, setSceneMeta] = useState<ConceptSceneState>({ bgColor: '#FFF7E0' });
  const [diagKey, setDiagKey] = useState(0);
  const [irisState, setIrisState] = useState<{ key: number; color: string }>({
    key: 0,
    color: '#FFF7E0',
  });

  const elapsedRef = useRef(0);
  const playingRef = useRef(true);
  const finishedRef = useRef(false);
  const lastTsRef = useRef(0);
  const prevSceneIdxRef = useRef(-1);

  const durations = useMemo(
    () => concept?.sceneDurations ?? ([2000, 3600, 3600, 4000] as [number, number, number, number]),
    [concept]
  );
  const totalMs = durations[0] + durations[1] + durations[2] + durations[3];

  const getSceneIndex = useCallback(
    (ms: number) => {
      let acc = 0;
      for (let i = 0; i < durations.length; i++) {
        acc += durations[i];
        if (ms < acc) return i;
      }
      return durations.length - 1;
    },
    [durations]
  );

  // Dispose Web Audio context cleanly on unmount
  useEffect(() => {
    return () => {
      sfx.dispose();
    };
  }, [sfx]);

  // Unlock AudioContext on first user gesture if browser suspended autoplay
  useEffect(() => {
    if (!isOpen || !sfxEnabled) return;
    const resumeIfEnabled = () => {
      if (sfx.isEnabled()) sfx.unlock();
    };
    window.addEventListener('pointerdown', resumeIfEnabled, { passive: true });
    window.addEventListener('keydown', resumeIfEnabled, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', resumeIfEnabled);
      window.removeEventListener('keydown', resumeIfEnabled);
    };
  }, [isOpen, sfxEnabled, sfx]);

  // Reset timeline whenever modal opens
  useEffect(() => {
    if (!isOpen || !concept) return;
    elapsedRef.current = 0;
    playingRef.current = true;
    finishedRef.current = false;
    prevSceneIdxRef.current = 0;
    setElapsedMs(0);
    setPlaying(true);
    setIsFinished(false);
    setSceneCycleKey((k) => k + 1);
    setSceneMeta({ bgColor: '#FFF7E0' });
  }, [isOpen, concept]);

  // 60fps requestAnimationFrame timeline loop (single playthrough, stops at end & reveals Practice CTA)
  useEffect(() => {
    if (!isOpen || !concept) return;
    let rafId = 0;
    lastTsRef.current = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(60, now - lastTsRef.current);
      lastTsRef.current = now;

      if (playingRef.current && !finishedRef.current) {
        const next = elapsedRef.current + dt;
        if (next >= totalMs) {
          elapsedRef.current = totalMs;
          playingRef.current = false;
          finishedRef.current = true;
          setElapsedMs(totalMs);
          setPlaying(false);
          setIsFinished(true);
          sfx.ding([523, 659, 784, 1046]);
        } else {
          elapsedRef.current = next;
          const nextIdx = getSceneIndex(next);
          if (nextIdx !== prevSceneIdxRef.current) {
            prevSceneIdxRef.current = nextIdx;
          }
          setElapsedMs(next);
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isOpen, concept, totalMs, getSceneIndex, sfx]);

  // Keyboard shortcuts while modal is open (Escape to close, Space to toggle play/replay)
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        onClose();
      } else if (e.key === ' ') {
        e.preventDefault();
        e.stopPropagation();
        if (finishedRef.current) {
          elapsedRef.current = 0;
          prevSceneIdxRef.current = 0;
          finishedRef.current = false;
          playingRef.current = true;
          setIsFinished(false);
          setPlaying(true);
          setElapsedMs(0);
          setSceneCycleKey((k) => k + 1);
        } else {
          playingRef.current = !playingRef.current;
          setPlaying(playingRef.current);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [isOpen, onClose]);

  const handleSceneMetaChange = useCallback((meta: ConceptSceneState) => {
    setSceneMeta(meta);
    if (meta.transition === 'diag') {
      setDiagKey((k) => k + 1);
    } else if (meta.transition === 'iris') {
      setIrisState((prev) => ({ key: prev.key + 1, color: meta.irisColor || '#FFF7E0' }));
    }
  }, []);

  if (!isOpen || !concept) return null;

  const sceneIndex = getSceneIndex(elapsedMs);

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
    prevSceneIdxRef.current = 0;
    finishedRef.current = false;
    playingRef.current = true;
    setIsFinished(false);
    setPlaying(true);
    setElapsedMs(0);
    setSceneCycleKey((k) => k + 1);
  };

  const handleJumpScene = (idx: number) => {
    let start = 0;
    for (let i = 0; i < idx; i++) start += durations[i];
    elapsedRef.current = start + 15;
    prevSceneIdxRef.current = idx;
    finishedRef.current = false;
    playingRef.current = true;
    setIsFinished(false);
    setPlaying(true);
    setElapsedMs(elapsedRef.current);
    setSceneCycleKey((k) => k + 1);
  };

  const handleToggleSfx = () => {
    const next = !sfxEnabled;
    setSfxEnabled(next);
    sfx.setEnabled(next);
    if (next) sfx.ding([659, 880]);
  };

  const handleStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    if (sfxEnabled) sfx.unlock();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isEn ? concept.titleEn : concept.titleKo}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10040,
        background: 'rgba(15, 23, 42, 0.78)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '720px',
          borderRadius: '20px',
          overflow: 'hidden',
          border: '1px solid rgba(255, 255, 255, 0.16)',
          background: '#0f172a',
          boxShadow: '0 28px 70px rgba(0, 0, 0, 0.55)',
          userSelect: 'none',
        }}
      >
        {/* 16:9 Full-Bleed Kinetic Motion Stage */}
        <div
          onClick={handleStageClick}
          style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '16 / 9',
            overflow: 'hidden',
            backgroundColor: sceneMeta.bgColor,
            transition: 'background-color 0.42s cubic-bezier(0.22, 1, 0.36, 1)',
            cursor: 'pointer',
          }}
        >
          {/* Diagonal Stripe Wipe Overlay */}
          {diagKey > 0 && (
            <div
              key={`diag-${diagKey}`}
              className="cm-diag-wipe"
              style={{
                position: 'absolute',
                inset: 0,
                zIndex: 30,
                pointerEvents: 'none',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: '14px',
              }}
            >
              <div style={{ height: '64px', width: '140%', marginLeft: '-20%', background: '#8CC63F', borderRadius: '999px' }} />
              <div style={{ height: '74px', width: '140%', marginLeft: '-20%', background: '#FFF7E0', borderRadius: '999px' }} />
              <div style={{ height: '64px', width: '140%', marginLeft: '-20%', background: '#58B9F2', borderRadius: '999px' }} />
            </div>
          )}

          {/* Central Iris Circle Wipe Overlay */}
          {irisState.key > 0 && (
            <div
              key={`iris-${irisState.key}`}
              className="cm-iris-anim"
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                width: '940px',
                height: '940px',
                borderRadius: '999px',
                background: irisState.color,
                zIndex: 30,
                pointerEvents: 'none',
              }}
            />
          )}

          {/* Top Floating Controls: Badge + SFX Toggle + Close */}
          <div
            style={{
              position: 'absolute',
              top: '12px',
              left: '14px',
              right: '14px',
              zIndex: 40,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              pointerEvents: 'none',
            }}
          >
            <span
              style={{
                padding: '4px 11px',
                borderRadius: '999px',
                background: 'rgba(15, 23, 42, 0.72)',
                color: '#ffffff',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.76rem',
                fontWeight: 800,
                backdropFilter: 'blur(6px)',
              }}
            >
              {concept.badge}
            </span>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', pointerEvents: 'auto' }}>
              <button
                type="button"
                onClick={handleToggleSfx}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  padding: '5px 11px',
                  borderRadius: '999px',
                  background: 'rgba(15, 23, 42, 0.76)',
                  color: '#ffffff',
                  border: 'none',
                  fontSize: '0.74rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  backdropFilter: 'blur(6px)',
                }}
              >
                {sfxEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
                <span>
                  {sfxEnabled
                    ? isEn
                      ? 'SFX ON'
                      : '효과음 ON'
                    : isEn
                      ? 'Sound On'
                      : '소리 켜기'}
                </span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label={isEn ? 'Close' : '닫기'}
                style={{
                  width: '30px',
                  height: '30px',
                  borderRadius: '999px',
                  background: 'rgba(15, 23, 42, 0.76)',
                  color: '#ffffff',
                  border: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  backdropFilter: 'blur(6px)',
                }}
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Top-Right Circular 3D Mascot Reaction Bubble */}
          {sceneMeta.mascot && (
            <div
              key={`mascot-${sceneIndex}-${sceneCycleKey}`}
              style={{
                position: 'absolute',
                top: '54px',
                right: '20px',
                zIndex: 25,
                display: 'flex',
                alignItems: 'center',
              }}
            >
              {sceneMeta.mascot.badge && (
                <div
                  className="cm-bubble-pop"
                  style={{
                    marginRight: '-14px',
                    marginTop: '-56px',
                    zIndex: 26,
                    width: '36px',
                    height: '36px',
                    borderRadius: '999px',
                    background: sceneMeta.mascot.badgeBg || '#4BB4E6',
                    color: '#ffffff',
                    fontWeight: 900,
                    fontSize: '1.05rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '2.5px solid #ffffff',
                    boxShadow: '0 6px 14px rgba(15, 23, 42, 0.25)',
                  }}
                >
                  {sceneMeta.mascot.badge}
                </div>
              )}
              <div
                className="cm-bubble-pop"
                style={{
                  width: '92px',
                  height: '92px',
                  borderRadius: '999px',
                  overflow: 'hidden',
                  border: '4px solid #ffffff',
                  background: '#b8ebe4',
                  boxShadow: '0 12px 26px rgba(15, 23, 42, 0.28)',
                }}
              >
                <img
                  src={MASCOT_SRC[sceneMeta.mascot.mood]}
                  alt="TypingCode Mascot"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transform: 'scale(1.22)',
                  }}
                />
              </div>
            </div>
          )}

          {/* Active Concept Scene */}
          {concept.id === 'print' && (
            <PrintConceptScene
              sceneIndex={sceneIndex}
              sceneCycleKey={sceneCycleKey}
              isEn={isEn}
              sfx={sfx}
              onSceneMetaChange={handleSceneMetaChange}
            />
          )}

          {/* Bottom Slim 4-Segment Clickable Progress Bar */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              zIndex: 40,
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '6px',
              padding: '0 12px 10px',
            }}
          >
            {durations.map((dur, idx) => {
              let start = 0;
              for (let i = 0; i < idx; i++) start += durations[i];
              const pct = Math.max(0, Math.min(1, (elapsedMs - start) / dur)) * 100;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleJumpScene(idx)}
                  aria-label={`Scene ${idx + 1}`}
                  style={{
                    padding: '6px 0 0',
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  <div
                    style={{
                      height: '6px',
                      borderRadius: '999px',
                      background: 'rgba(15, 23, 42, 0.2)',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        height: '100%',
                        width: `${pct}%`,
                        borderRadius: '999px',
                        background: '#ffffff',
                      }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Control Strip */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            padding: '12px 16px',
            background: '#0f172a',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              type="button"
              onClick={handleTogglePlay}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '7px 12px',
                borderRadius: '10px',
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                color: '#e2e8f0',
                fontSize: '0.78rem',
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
                padding: '7px 11px',
                borderRadius: '10px',
                background: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#cbd5e1',
                fontSize: '0.78rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              <RotateCcw size={13} />
              <span>{isEn ? 'Replay' : '처음부터'}</span>
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginLeft: '4px' }}>
              {[0, 1, 2, 3].map((idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleJumpScene(idx)}
                  style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '7px',
                    border: 'none',
                    background: sceneIndex === idx ? '#0d9488' : 'rgba(255, 255, 255, 0.08)',
                    color: sceneIndex === idx ? '#ffffff' : '#94a3b8',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                  }}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          </div>

          {isFinished ? (
            <button
              type="button"
              onClick={onClose}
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
                letterSpacing: '-0.01em',
                cursor: 'pointer',
              }}
            >
              <span>{isEn ? (finishLabelEn || 'Start Practice') : (finishLabelKo || '연습하기')}</span>
              <ArrowRight size={16} className="cm-arrow-nudge" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '7px 12px',
                borderRadius: '9px',
                background: 'transparent',
                border: '1px solid rgba(255, 255, 255, 0.14)',
                color: '#94a3b8',
                fontSize: '0.76rem',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              <span>{isEn ? 'Skip' : '건너뛰기'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
