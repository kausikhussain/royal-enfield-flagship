"use client";

/**
 * Restrained architectural soundscape built natively on Web Audio API.
 * Strictly muted by default; never autoplays until explicitly enabled by the user.
 */
class AtelierAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private oscLow: OscillatorNode | null = null;
  private oscFifth: OscillatorNode | null = null;
  private enabled = false;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public toggle(): boolean {
    if (this.enabled) {
      this.disable();
      return false;
    }
    return this.enable();
  }

  public enable(): boolean {
    if (typeof window === "undefined") return false;
    const AudioCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

    if (!AudioCtor) {
      this.enabled = true;
      return true;
    }

    try {
      if (!this.ctx) {
        this.ctx = new AudioCtor();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.0001;
        this.masterGain.connect(this.ctx.destination);

        const filter = this.ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 185;
        filter.connect(this.masterGain);

        this.oscLow = this.ctx.createOscillator();
        this.oscLow.type = "triangle";
        this.oscLow.frequency.value = 55; // Subtle A1 architectural hall resonance
        const gainA = this.ctx.createGain();
        gainA.gain.value = 0.45;
        this.oscLow.connect(gainA);
        gainA.connect(filter);
        this.oscLow.start();

        this.oscFifth = this.ctx.createOscillator();
        this.oscFifth.type = "sine";
        this.oscFifth.frequency.value = 82.41; // Warm E2 fifth harmonic
        const gainB = this.ctx.createGain();
        gainB.gain.value = 0.28;
        this.oscFifth.connect(gainB);
        gainB.connect(filter);
        this.oscFifth.start();
      }

      if (this.ctx.state === "suspended") {
        void this.ctx.resume();
      }
      if (this.masterGain) {
        this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
        this.masterGain.gain.setTargetAtTime(0.055, this.ctx.currentTime, 0.35);
      }
      this.enabled = true;
      this.playDetent();
      return true;
    } catch {
      // Headless / hardwareless browser fallback keeps interactive state clean
      this.enabled = true;
      return true;
    }
  }

  public disable(): void {
    this.enabled = false;
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.2);
    }
  }

  /** Quiet mechanical brass detent click on bay/room changes when user enabled audio */
  public playDetent(): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(620, now);
      osc.frequency.exponentialRampToValueAtTime(190, now + 0.045);
      g.gain.setValueAtTime(0.18, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.055);
    } catch {
      // Non-fatal
    }
  }

  public dispose(): void {
    this.enabled = false;
    try {
      this.oscLow?.stop();
      this.oscFifth?.stop();
      void this.ctx?.close();
    } catch {
      // Ignore cleanup errors
    }
    this.ctx = null;
    this.masterGain = null;
    this.oscLow = null;
    this.oscFifth = null;
  }
}

export const atelierAudio = new AtelierAudioEngine();
