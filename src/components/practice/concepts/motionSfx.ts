'use client';

export interface MotionSfxPlayer {
  unlock: () => void;
  setEnabled: (enabled: boolean) => void;
  isEnabled: () => boolean;
  pop: (freq?: number, delay?: number) => void;
  whoosh: () => void;
  ding: (notes?: number[]) => void;
  boing: () => void;
  correct: (isLevelClear?: boolean) => void;
  wrong: () => void;
  dispose: () => void;
}

export function createMotionSfx(defaultEnabled = true): MotionSfxPlayer {
  let ctx: AudioContext | null = null;
  let enabled = defaultEnabled;

  const ensure = (): AudioContext | null => {
    if (typeof window === 'undefined') return null;
    if (!ctx) {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  };

  return {
    unlock() {
      ensure();
      enabled = true;
    },
    setEnabled(next: boolean) {
      enabled = next;
      if (next) ensure();
    },
    isEnabled() {
      return enabled;
    },
    pop(freq = 520, delay = 0) {
      if (!enabled) return;
      const c = ensure();
      if (!c) return;
      const t = c.currentTime + delay;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.65, t + 0.08);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.14, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(t);
      osc.stop(t + 0.12);
    },
    whoosh() {
      if (!enabled) return;
      const c = ensure();
      if (!c) return;
      const dur = 0.22;
      const buf = c.createBuffer(1, Math.floor(c.sampleRate * dur), c.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) {
        d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
      }
      const src = c.createBufferSource();
      src.buffer = buf;
      const flt = c.createBiquadFilter();
      flt.type = 'bandpass';
      flt.frequency.setValueAtTime(340, c.currentTime);
      flt.frequency.exponentialRampToValueAtTime(1600, c.currentTime + dur);
      const gain = c.createGain();
      gain.gain.setValueAtTime(0.1, c.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + dur);
      src.connect(flt);
      flt.connect(gain);
      gain.connect(c.destination);
      src.start();
    },
    ding(notes = [523, 659]) {
      if (!enabled) return;
      const c = ensure();
      if (!c) return;
      notes.forEach((n, i) => {
        const t = c.currentTime + i * 0.09;
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(n, t);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.13, t + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
        osc.connect(gain);
        gain.connect(c.destination);
        osc.start(t);
        osc.stop(t + 0.28);
      });
    },
    boing() {
      if (!enabled) return;
      const c = ensure();
      if (!c) return;
      const t = c.currentTime;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, t);
      osc.frequency.exponentialRampToValueAtTime(185, t + 0.2);
      gain.gain.setValueAtTime(0.13, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(t);
      osc.stop(t + 0.24);
    },
    correct(isLevelClear = false) {
      if (!enabled) return;
      const c = ensure();
      if (!c) return;
      const notes = isLevelClear
        ? [523.25, 659.25, 783.99, 1046.5]
        : [523.25, 659.25, 783.99];
      const spacing = isLevelClear ? 0.085 : 0.072;
      notes.forEach((freq, i) => {
        const t = c.currentTime + i * spacing;
        const isLast = i === notes.length - 1;
        const dur = isLast ? (isLevelClear ? 0.42 : 0.28) : 0.19;
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(isLast ? 0.14 : 0.11, t + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
        osc.connect(gain);
        gain.connect(c.destination);
        osc.start(t);
        osc.stop(t + dur + 0.02);
      });
    },
    wrong() {
      if (!enabled) return;
      const c = ensure();
      if (!c) return;
      const notes = [311.13, 233.08];
      notes.forEach((freq, i) => {
        const t = c.currentTime + i * 0.11;
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.92, t + 0.14);
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.linearRampToValueAtTime(0.11, t + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
        osc.connect(gain);
        gain.connect(c.destination);
        osc.start(t);
        osc.stop(t + 0.18);
      });
    },
    dispose() {
      if (ctx) {
        ctx.close().catch(() => {});
        ctx = null;
      }
    },
  };
}
