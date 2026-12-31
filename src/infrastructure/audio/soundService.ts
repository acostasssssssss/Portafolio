import { useSyncExternalStore } from 'react';

const STORAGE_KEY = 'portfolio_sound_muted';
const HOVER_THROTTLE_MS = 65;

type Listener = () => void;

function readInitialMuted(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

class SoundService {
  private ctx: AudioContext | null = null;
  private muted: boolean = readInitialMuted();
  private lastHoverAt = 0;
  private listeners = new Set<Listener>();

  private getContext(): AudioContext | null {
    if (this.muted) return null;

    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }

      if (this.ctx.state === 'suspended') {
        void this.ctx.resume().catch(() => {
          // Browser blocked autoplay before user interaction
        });
      }

      return this.ctx;
    } catch {
      return null;
    }
  }

  private emit(): void {
    this.listeners.forEach((listener) => listener());
  }

  private scheduleTone(
    ctx: AudioContext,
    options: {
      startTime: number;
      duration: number;
      startFreq: number;
      endFreq?: number;
      maxGain: number;
      type?: OscillatorType;
    }
  ): void {
    const {
      startTime,
      duration,
      startFreq,
      endFreq,
      maxGain,
      type = 'sine',
    } = options;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, startTime);
    if (endFreq !== undefined && endFreq !== startFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, startTime + duration);
    }

    const attackTime = Math.min(0.006, duration * 0.25);
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(maxGain, startTime + attackTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.01);
  }

  subscribe = (listener: Listener): (() => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  getMutedSnapshot = (): boolean => this.muted;

  playHover = (): void => {
    if (this.muted) return;

    const nowMs = performance.now();
    if (nowMs - this.lastHoverAt < HOVER_THROTTLE_MS) return;
    this.lastHoverAt = nowMs;

    const ctx = this.getContext();
    if (!ctx) return;

    try {
      this.scheduleTone(ctx, {
        startTime: ctx.currentTime,
        duration: 0.035,
        startFreq: 680,
        endFreq: 820,
        maxGain: 0.025,
        type: 'sine',
      });
    } catch {
      // Ignore audio scheduling errors
    }
  };

  playNavigate = (): void => {
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      this.scheduleTone(ctx, {
        startTime: ctx.currentTime,
        duration: 0.075,
        startFreq: 260,
        endFreq: 190,
        maxGain: 0.055,
        type: 'sine',
      });
    } catch {
      // Ignore audio scheduling errors
    }
  };

  playSelect = (): void => {
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      this.scheduleTone(ctx, {
        startTime: now,
        duration: 0.095,
        startFreq: 440,
        maxGain: 0.045,
        type: 'sine',
      });
      this.scheduleTone(ctx, {
        startTime: now + 0.035,
        duration: 0.095,
        startFreq: 660,
        maxGain: 0.05,
        type: 'sine',
      });
    } catch {
      // Ignore audio scheduling errors
    }
  };

  toggleMute = (): void => {
    this.muted = !this.muted;

    try {
      window.localStorage.setItem(STORAGE_KEY, String(this.muted));
    } catch {
      // Ignore storage errors
    }

    this.emit();

    if (!this.muted) {
      this.lastHoverAt = 0;
      this.playHover();
    }
  };
}

export const soundService = new SoundService();

export function useSoundMuted(): boolean {
  return useSyncExternalStore(
    soundService.subscribe,
    soundService.getMutedSnapshot,
    () => false
  );
}
