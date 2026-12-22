/**
 * Lightweight Web Audio synthesizer for soft candlelit piano ambience
 * and delicate golden chimes — zero external audio dependencies.
 */
class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private intervalId: number | null = null;
  private isPlaying = false;
  private step = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playSoftNote(freq: number, duration = 3.2, gainPeak = 0.035): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const harm = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    harm.type = 'triangle';
    harm.frequency.setValueAtTime(freq * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1100, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.09);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    const harmGain = ctx.createGain();
    harmGain.gain.setValueAtTime(0.18, now);

    osc.connect(filter);
    harm.connect(harmGain);
    harmGain.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    harm.start(now);
    osc.stop(now + duration + 0.05);
    harm.stop(now + duration + 0.05);
  }

  start(): boolean {
    if (this.isPlaying) return true;
    const ctx = this.ensureContext();
    if (!ctx) return false;
    this.isPlaying = true;

    // Gentle D-major-9 / B-minor-9 nocturne progression
    const chords = [
      [293.66, 369.99, 440.0, 554.37],
      [246.94, 293.66, 369.99, 440.0],
      [196.0, 246.94, 293.66, 369.99],
      [220.0, 277.18, 329.63, 415.3],
    ];

    const trigger = () => {
      if (!this.isPlaying) return;
      const chord = chords[this.step % chords.length];
      chord.forEach((note, idx) => {
        window.setTimeout(() => {
          if (this.isPlaying) {
            this.playSoftNote(note, 3.8, 0.022);
          }
        }, idx * 420);
      });
      this.step += 1;
    };

    trigger();
    this.intervalId = window.setInterval(trigger, 4200);
    return true;
  }

  stop(): void {
    this.isPlaying = false;
    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    return this.start();
  }

  playChime(): void {
    if (!this.isPlaying) return;
    [587.33, 739.99, 880.0].forEach((freq, idx) => {
      window.setTimeout(() => this.playSoftNote(freq, 1.8, 0.032), idx * 95);
    });
  }

  playCelebrationChord(): void {
    if (!this.isPlaying) return;
    [293.66, 369.99, 440.0, 554.37, 587.33, 739.99].forEach((freq, idx) => {
      window.setTimeout(() => this.playSoftNote(freq, 4.5, 0.038), idx * 120);
    });
  }

  getActive(): boolean {
    return this.isPlaying;
  }
}

export const ambientAudio = new AmbientAudioEngine();
