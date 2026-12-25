/**
 * Ambient felt-piano synthesizer ported from the original portfolio.
 * Uses Web Audio API (Fmaj7 - Dm7 - Em7 - Am9) with zero external audio assets needed.
 * Never autoplays before explicit user interaction.
 */
class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private timerId: number | null = null;
  private chordIndex = 0;
  private isPlaying = false;

  private readonly chords: number[][] = [
    [174.61, 220.0, 261.63, 329.63, 392.0], // Fmaj7
    [146.83, 220.0, 261.63, 329.63, 349.23], // Dm7
    [164.81, 246.94, 293.66, 392.0, 493.88], // Em7
    [110.0, 196.0, 246.94, 261.63, 329.63], // Am9
  ];

  private initContext() {
    if (this.ctx) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.0001;

    this.filter = this.ctx.createBiquadFilter();
    this.filter.type = 'lowpass';
    this.filter.frequency.value = 1150;
    this.filter.Q.value = 0.8;

    this.filter.connect(this.masterGain);
    this.masterGain.connect(this.ctx.destination);
  }

  private playChord() {
    if (!this.isPlaying || !this.ctx || !this.filter) return;
    const now = this.ctx.currentTime;
    const chord = this.chords[this.chordIndex % this.chords.length];
    this.chordIndex += 1;

    chord.forEach((freq, idx) => {
      if (!this.ctx || !this.filter) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq * (idx === 0 ? 0.5 : 1), now);
      osc.detune.setValueAtTime((idx % 2 === 0 ? 1 : -1) * 3.5, now);

      const peak = idx === 0 ? 0.08 : 0.028;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(peak, now + 2.1 + idx * 0.2);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 7.2);

      osc.connect(gain);
      gain.connect(this.filter);
      osc.start(now);
      osc.stop(now + 7.5);
    });

    const melodyNotes = [chord[2] * 2, chord[4], chord[3] * 2];
    melodyNotes.forEach((freq, i) => {
      if (!this.ctx || !this.filter) return;
      const start = now + 0.8 + i * 1.45;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.045, start + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 3.2);

      osc.connect(gain);
      gain.connect(this.filter);
      osc.start(start);
      osc.stop(start + 3.4);
    });
  }

  public async play(): Promise<boolean> {
    try {
      this.initContext();
      if (!this.ctx || !this.masterGain) return false;
      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }
      this.isPlaying = true;
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.42, now + 1.1);
      this.playChord();
      if (this.timerId !== null) window.clearInterval(this.timerId);
      this.timerId = window.setInterval(() => this.playChord(), 5400);
      sessionStorage.setItem('tera-audio-pref', 'on');
      return true;
    } catch {
      this.isPlaying = false;
      return false;
    }
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
    }
    sessionStorage.setItem('tera-audio-pref', 'off');
  }

  public async toggle(): Promise<boolean> {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    return this.play();
  }

  public getState(): boolean {
    return this.isPlaying;
  }
}

export const ambientAudio = new AmbientAudioEngine();
