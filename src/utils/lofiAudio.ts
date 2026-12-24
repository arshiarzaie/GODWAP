// Generative Lo-Fi + Cozy Rain ambient engine & Pomodoro completion chime using Web Audio API.
class LofiAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private chordTimer: number | null = null;
  private vinylNode: AudioBufferSourceNode | null = null;
  private rainNode: AudioBufferSourceNode | null = null;
  private rainGain: GainNode | null = null;
  private isRunning = false;
  private volume = 0.6;
  private rainEnabled = false;
  private sfxEnabled = true;
  private chordIndex = 0;

  constructor() {
    if (typeof window !== 'undefined') {
      try {
        const stored = window.localStorage.getItem('codevibe_sfx_v1');
        if (stored === 'false') this.sfxEnabled = false;
      } catch {
        // Ignore storage errors
      }
    }
  }

  private readonly chords: number[][] = [
    [220.0, 261.63, 329.63, 392.0], // Am7
    [174.61, 220.0, 261.63, 329.63], // Fmaj7
    [196.0, 246.94, 293.66, 349.23], // G6
    [164.81, 196.0, 246.94, 293.66], // Em7
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.14 * this.volume;
      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  public setVolume(val: number) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(0.14 * this.volume, this.ctx.currentTime, 0.05);
    }
  }

  public getVolume(): number {
    return this.volume;
  }

  public setRainEnabled(enabled: boolean) {
    this.rainEnabled = enabled;
    if (!this.isRunning) return;
    if (enabled && !this.rainNode) {
      this.startRainLayer();
    } else if (!enabled && this.rainNode) {
      this.stopRainLayer();
    }
  }

  public getRainEnabled(): boolean {
    return this.rainEnabled;
  }

  public setSfxEnabled(enabled: boolean) {
    this.sfxEnabled = enabled;
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem('codevibe_sfx_v1', enabled ? 'true' : 'false');
      } catch {
        // Ignore storage errors
      }
    }
  }

  public getSfxEnabled(): boolean {
    return this.sfxEnabled;
  }

  private playToneSequence(
    notes: Array<{ freq: number; delay: number; duration: number; type?: OscillatorType; gain?: number }>,
  ) {
    if (!this.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    const now = ctx.currentTime;
    const scale = Math.max(0.25, this.volume);
    notes.forEach(({ freq, delay, duration, type = 'sine', gain = 0.12 }) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, now + delay);
      g.gain.exponentialRampToValueAtTime(gain * scale, now + delay + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + delay + duration);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + delay);
      osc.stop(now + delay + duration + 0.04);
    });
  }

  public playSuccess() {
    this.playToneSequence([
      { freq: 523.25, delay: 0, duration: 0.18, type: 'triangle', gain: 0.11 }, // C5
      { freq: 659.25, delay: 0.08, duration: 0.24, type: 'sine', gain: 0.12 }, // E5
      { freq: 783.99, delay: 0.16, duration: 0.36, type: 'sine', gain: 0.13 }, // G5
    ]);
  }

  public playError() {
    this.playToneSequence([
      { freq: 246.94, delay: 0, duration: 0.16, type: 'triangle', gain: 0.1 }, // B3
      { freq: 196.0, delay: 0.09, duration: 0.24, type: 'triangle', gain: 0.1 }, // G3
    ]);
  }

  public playUnlock() {
    this.playToneSequence([
      { freq: 587.33, delay: 0, duration: 0.2, type: 'sine', gain: 0.11 }, // D5
      { freq: 739.99, delay: 0.09, duration: 0.22, type: 'sine', gain: 0.12 }, // F#5
      { freq: 880.0, delay: 0.18, duration: 0.28, type: 'triangle', gain: 0.12 }, // A5
      { freq: 1174.66, delay: 0.27, duration: 0.48, type: 'sine', gain: 0.14 }, // D6
    ]);
  }

  public playLevelUp() {
    this.playToneSequence([
      { freq: 523.25, delay: 0, duration: 0.16, type: 'triangle', gain: 0.12 }, // C5
      { freq: 659.25, delay: 0.08, duration: 0.16, type: 'triangle', gain: 0.12 }, // E5
      { freq: 783.99, delay: 0.16, duration: 0.18, type: 'triangle', gain: 0.13 }, // G5
      { freq: 1046.5, delay: 0.24, duration: 0.56, type: 'sine', gain: 0.15 }, // C6
    ]);
  }

  private playChord() {
    if (!this.ctx || !this.masterGain || !this.isRunning) return;
    const now = this.ctx.currentTime;
    const chord = this.chords[this.chordIndex % this.chords.length];
    this.chordIndex += 1;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 720;
    filter.Q.value = 0.7;
    filter.connect(this.masterGain);

    chord.forEach((freq, i) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();
      osc.type = i === 0 ? 'triangle' : 'sine';
      osc.frequency.value = freq;
      osc.detune.value = (i - 1.5) * 4;

      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.exponentialRampToValueAtTime(0.22 / chord.length, now + 0.35 + i * 0.04);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 3.4);

      osc.connect(noteGain);
      noteGain.connect(filter);
      osc.start(now + i * 0.03);
      osc.stop(now + 3.5);
    });
  }

  private startVinylHiss() {
    if (!this.ctx || !this.masterGain) return;
    const bufferSize = this.ctx.sampleRate * 2;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = (Math.random() * 2 - 1) * 0.08;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1800;
    filter.Q.value = 0.5;

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.value = 0.09;

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(this.masterGain);
    noise.start();
    this.vinylNode = noise;
  }

  private startRainLayer() {
    if (!this.ctx || !this.masterGain || this.rainNode) return;
    const bufferSize = this.ctx.sampleRate * 3;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    // Warm pink-ish rain noise using simple 1-pole smoothing
    let last = 0;
    for (let i = 0; i < bufferSize; i += 1) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.06 * white) / 1.06;
      data[i] = last * 0.9;
    }

    const rain = this.ctx.createBufferSource();
    rain.buffer = buffer;
    rain.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1150;

    const gain = this.ctx.createGain();
    gain.gain.value = 0.24;

    rain.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    rain.start();

    this.rainNode = rain;
    this.rainGain = gain;
  }

  private stopRainLayer() {
    if (this.rainNode) {
      try {
        this.rainNode.stop();
        this.rainNode.disconnect();
      } catch {
        // Ignore already-stopped nodes
      }
      this.rainNode = null;
    }
    if (this.rainGain) {
      this.rainGain.disconnect();
      this.rainGain = null;
    }
  }

  public playChime() {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, now + idx * 0.12);
      g.gain.exponentialRampToValueAtTime(0.18, now + idx * 0.12 + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.12 + 0.9);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now + idx * 0.12);
      osc.stop(now + idx * 0.12 + 0.95);
    });
  }

  public start() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    if (this.isRunning) return;
    this.isRunning = true;
    this.startVinylHiss();
    if (this.rainEnabled) {
      this.startRainLayer();
    }
    this.playChord();
    this.chordTimer = window.setInterval(() => this.playChord(), 3600);
  }

  public stop() {
    this.isRunning = false;
    if (this.chordTimer !== null) {
      window.clearInterval(this.chordTimer);
      this.chordTimer = null;
    }
    if (this.vinylNode) {
      try {
        this.vinylNode.stop();
        this.vinylNode.disconnect();
      } catch {
        // Ignore already-stopped nodes
      }
      this.vinylNode = null;
    }
    this.stopRainLayer();
  }
}

export const lofiAudio = new LofiAudioEngine();
