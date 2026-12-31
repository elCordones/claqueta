const MUSIC_ENABLED_KEY = 'accio_music_enabled_v1';
const MUSIC_VOLUME_KEY = 'accio_music_volume_v1';

export type AmbientVolumeLevel = 'low' | 'medium';

const VOLUME_GAINS: Record<AmbientVolumeLevel, number> = {
  low: 0.14,
  medium: 0.24,
};

// 8-bar warm cinema foyer / jazz-lounge chord progression in F major (~76 BPM)
// Fmaj7 -> Dm9 -> Gm9 -> C9 -> Am7 -> Dm7 -> Bbmaj7 -> C9sus4/C7
const PROGRESSION: Array<{
  bass: number;
  chord: number[];
  sparkle?: number;
}> = [
  { bass: 87.31, chord: [174.61, 220.0, 261.63, 329.63], sparkle: 659.25 }, // Fmaj7
  { bass: 73.42, chord: [146.83, 220.0, 261.63, 329.63] }, // Dm9
  { bass: 98.0, chord: [196.0, 233.08, 293.66, 349.23], sparkle: 587.33 }, // Gm9
  { bass: 130.81, chord: [196.0, 233.08, 293.66, 329.63] }, // C9
  { bass: 110.0, chord: [220.0, 261.63, 329.63, 392.0], sparkle: 783.99 }, // Am7
  { bass: 73.42, chord: [174.61, 220.0, 261.63, 329.63] }, // Dm7
  { bass: 116.54, chord: [174.61, 220.0, 293.66, 349.23], sparkle: 698.46 }, // Bbmaj7
  { bass: 130.81, chord: [174.61, 233.08, 293.66, 392.0] }, // C9sus4
];

const BAR_DURATION_SEC = (60 / 76) * 4; // ~3.158s per bar
const LOOKAHEAD_MS = 180;
const SCHEDULE_AHEAD_SEC = 0.45;

/**
 * Synthesizes a subtle, warm cinema foyer lounge loop using the Web Audio API.
 * Zero external audio files, offline-ready, and safe to call in jsdom / non-audio environments.
 */
class AmbientMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private enabled: boolean = true;
  private volumeLevel: AmbientVolumeLevel = 'low';
  private muted: boolean = false;
  private ducked: boolean = false;
  private unlocked: boolean = false;
  private timerId: number | null = null;
  private nextBarTime: number = 0;
  private barIndex: number = 0;
  private visibilityBound: boolean = false;

  constructor() {
    try {
      const savedEnabled = localStorage.getItem(MUSIC_ENABLED_KEY);
      this.enabled = savedEnabled === null ? true : savedEnabled === '1';
      const savedVol = localStorage.getItem(MUSIC_VOLUME_KEY);
      this.volumeLevel = savedVol === 'medium' ? 'medium' : 'low';
    } catch {
      this.enabled = true;
      this.volumeLevel = 'low';
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public getVolumeLevel(): AmbientVolumeLevel {
    return this.volumeLevel;
  }

  public setEnabled(val: boolean): void {
    this.enabled = val;
    try {
      localStorage.setItem(MUSIC_ENABLED_KEY, val ? '1' : '0');
    } catch {
      // Ignore storage errors
    }
    this.updateGain();
    if (val && this.unlocked && !this.muted) {
      this.startLoop();
    } else if (!val) {
      this.stopLoop();
    }
  }

  public setVolumeLevel(level: AmbientVolumeLevel): void {
    this.volumeLevel = level;
    try {
      localStorage.setItem(MUSIC_VOLUME_KEY, level);
    } catch {
      // Ignore storage errors
    }
    this.updateGain();
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    this.updateGain();
    if (muted) {
      this.stopLoop();
    } else if (this.enabled && this.unlocked) {
      this.startLoop();
    }
  }

  public setDucked(ducked: boolean): void {
    if (this.ducked === ducked) return;
    this.ducked = ducked;
    this.updateGain();
  }

  public unlock(): void {
    this.unlocked = true;
    if (!this.enabled || this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    this.bindVisibility();
    this.startLoop();
  }

  public stop(): void {
    this.stopLoop();
    if (this.masterGain && this.ctx) {
      try {
        this.masterGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05);
      } catch {
        // Ignore
      }
    }
  }

  private getTargetGain(): number {
    if (!this.enabled || this.muted) return 0;
    if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return 0;
    const base = VOLUME_GAINS[this.volumeLevel];
    return this.ducked ? base * 0.25 : base;
  }

  private updateGain(): void {
    if (!this.ctx || !this.masterGain) return;
    try {
      this.masterGain.gain.setTargetAtTime(this.getTargetGain(), this.ctx.currentTime, 0.12);
    } catch {
      // Ignore
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      try {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(this.getTargetGain(), this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);
      } catch {
        this.ctx = null;
        this.masterGain = null;
        return null;
      }
    }
    return this.ctx;
  }

  private bindVisibility(): void {
    if (this.visibilityBound || typeof document === 'undefined') return;
    this.visibilityBound = true;
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        this.stopLoop();
        this.updateGain();
      } else if (this.enabled && !this.muted && this.unlocked) {
        this.updateGain();
        this.startLoop();
      }
    });
  }

  private startLoop(): void {
    if (this.timerId !== null || typeof window === 'undefined') return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    this.nextBarTime = ctx.currentTime + 0.08;
    this.updateGain();
    this.timerId = window.setInterval(() => this.scheduler(), LOOKAHEAD_MS);
    this.scheduler();
  }

  private stopLoop(): void {
    if (this.timerId !== null && typeof window !== 'undefined') {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  private scheduler(): void {
    if (!this.ctx || !this.masterGain || !this.enabled || this.muted) return;
    if (typeof document !== 'undefined' && document.visibilityState === 'hidden') return;

    while (this.nextBarTime < this.ctx.currentTime + SCHEDULE_AHEAD_SEC) {
      this.scheduleBar(this.barIndex, this.nextBarTime);
      this.nextBarTime += BAR_DURATION_SEC;
      this.barIndex = (this.barIndex + 1) % PROGRESSION.length;
    }
  }

  private scheduleBar(idx: number, startTime: number): void {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master) return;

    const bar = PROGRESSION[idx];
    const halfBar = BAR_DURATION_SEC / 2;

    // Warm Rhodes-style chord with gentle ~25ms roll stagger
    const chordFilter = ctx.createBiquadFilter();
    chordFilter.type = 'lowpass';
    chordFilter.frequency.setValueAtTime(1050, startTime);
    chordFilter.connect(master);

    bar.chord.forEach((freq, noteIdx) => {
      const t0 = startTime + noteIdx * 0.025;
      const oscSine = ctx.createOscillator();
      const oscTri = ctx.createOscillator();
      const noteGain = ctx.createGain();
      const triGain = ctx.createGain();

      oscSine.type = 'sine';
      oscSine.frequency.setValueAtTime(freq, t0);

      oscTri.type = 'triangle';
      oscTri.frequency.setValueAtTime(freq, t0);
      triGain.gain.setValueAtTime(0.2, t0);

      noteGain.gain.setValueAtTime(0.0001, t0);
      noteGain.gain.linearRampToValueAtTime(0.11, t0 + 0.04);
      noteGain.gain.exponentialRampToValueAtTime(0.0008, t0 + 2.4);

      oscSine.connect(noteGain);
      oscTri.connect(triGain);
      triGain.connect(noteGain);
      noteGain.connect(chordFilter);

      oscSine.start(t0);
      oscTri.start(t0);
      oscSine.stop(t0 + 2.5);
      oscTri.stop(t0 + 2.5);
    });

    // Warm upright bass on beats 1 and 3
    const bassFilter = ctx.createBiquadFilter();
    bassFilter.type = 'lowpass';
    bassFilter.frequency.setValueAtTime(320, startTime);
    bassFilter.connect(master);

    [0, halfBar].forEach((offset, beatIdx) => {
      const t0 = startTime + offset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(beatIdx === 0 ? bar.bass : bar.bass * 1.498, t0);

      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(beatIdx === 0 ? 0.18 : 0.12, t0 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 1.1);

      osc.connect(gain);
      gain.connect(bassFilter);
      osc.start(t0);
      osc.stop(t0 + 1.15);
    });

    // Very quiet high sparkle note on alternating bars
    if (bar.sparkle) {
      const t0 = startTime + halfBar + 0.15;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(bar.sparkle, t0);

      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(0.035, t0 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0005, t0 + 1.4);

      osc.connect(gain);
      gain.connect(chordFilter);
      osc.start(t0);
      osc.stop(t0 + 1.45);
    }
  }
}

export const ambientMusic = new AmbientMusicEngine();
