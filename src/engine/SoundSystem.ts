import { WeaponKind } from '../types';

class SoundSystem {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  public muted = false;
  public volume = 0.45;

  public unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.createNoiseBuffer();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  private createNoiseBuffer() {
    if (!this.ctx) return;
    const len = this.ctx.sampleRate * 1.5;
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buf;
  }

  private ensureReady(): AudioContext | null {
    if (this.muted) return null;
    if (!this.ctx) this.unlock();
    if (!this.ctx || this.ctx.state !== 'running') return null;
    return this.ctx;
  }

  public playGunshot(kind: WeaponKind, distance = 0) {
    const ctx = this.ensureReady();
    if (!ctx || !this.noiseBuffer) return;

    const atten = Math.max(0.06, 1 / (1 + distance * 0.055));
    const now = ctx.currentTime;
    const masterGain = ctx.createGain();
    masterGain.gain.value = this.volume * atten;
    masterGain.connect(ctx.destination);

    // Noise burst (gunpowder crack)
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    const gain = ctx.createGain();

    let dur = 0.14;
    let freq = 1100;
    let bodyFreq = 150;
    let bodyDur = 0.09;

    switch (kind) {
      case 'sniper':
        dur = 0.36;
        freq = 650;
        bodyFreq = 90;
        bodyDur = 0.25;
        break;
      case 'shotgun':
        dur = 0.28;
        freq = 520;
        bodyFreq = 85;
        bodyDur = 0.18;
        break;
      case 'lmg':
        dur = 0.16;
        freq = 900;
        bodyFreq = 125;
        bodyDur = 0.11;
        break;
      case 'rifle':
        dur = 0.15;
        freq = 1250;
        bodyFreq = 145;
        bodyDur = 0.09;
        break;
      case 'smg':
        dur = 0.09;
        freq = 1800;
        bodyFreq = 210;
        bodyDur = 0.06;
        break;
      default: // pistol
        dur = 0.11;
        freq = 1600;
        bodyFreq = 190;
        bodyDur = 0.07;
        break;
    }

    filter.frequency.setValueAtTime(freq, now);
    filter.frequency.exponentialRampToValueAtTime(220, now + dur);
    filter.Q.value = 0.9;

    gain.gain.setValueAtTime(0.9, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);
    src.start(now);
    src.stop(now + dur + 0.02);

    // Low punch oscillator
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(bodyFreq, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + bodyDur);
    oscGain.gain.setValueAtTime(0.75, now);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + bodyDur);
    osc.connect(oscGain);
    oscGain.connect(masterGain);
    osc.start(now);
    osc.stop(now + bodyDur + 0.02);
  }

  public playMelee(isShield = false) {
    const ctx = this.ensureReady();
    if (!ctx || !this.noiseBuffer) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(isShield ? 380 : 1900, now);
    filter.frequency.exponentialRampToValueAtTime(isShield ? 140 : 450, now + 0.14);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(this.volume * 0.65, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
    src.stop(now + 0.16);
  }

  public playShieldClang() {
    const ctx = this.ensureReady();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(190, now + 0.12);
    gain.gain.setValueAtTime(this.volume * 0.45, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  public playHitMarker(headshot: boolean) {
    const ctx = this.ensureReady();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = headshot ? 'sine' : 'triangle';
    osc.frequency.setValueAtTime(headshot ? 1480 : 880, now);
    osc.frequency.exponentialRampToValueAtTime(headshot ? 2200 : 420, now + (headshot ? 0.11 : 0.06));
    gain.gain.setValueAtTime(this.volume * (headshot ? 0.75 : 0.45), now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + (headshot ? 0.13 : 0.07));
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  public playExplosion(distance = 0) {
    const ctx = this.ensureReady();
    if (!ctx || !this.noiseBuffer) return;
    const atten = Math.max(0.12, 1 / (1 + distance * 0.035));
    const now = ctx.currentTime;

    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(480, now);
    filter.frequency.exponentialRampToValueAtTime(55, now + 0.85);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(this.volume * 1.4 * atten, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(now);
    src.stop(now + 0.95);
  }

  public playFlashRing(intensity: number) {
    const ctx = this.ensureReady();
    if (!ctx || intensity < 0.2) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(3400, now);
    gain.gain.setValueAtTime(this.volume * 0.32 * intensity, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.8 * intensity);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 1.9 * intensity);
  }

  public playCashPickup() {
    const ctx = this.ensureReady();
    if (!ctx) return;
    const now = ctx.currentTime;
    const freqs = [988, 1318.5, 1760];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + idx * 0.045);
      gain.gain.setValueAtTime(this.volume * 0.35, now + idx * 0.045);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.045 + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.045);
      osc.stop(now + idx * 0.045 + 0.15);
    });
  }

  public playReload() {
    const ctx = this.ensureReady();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.setValueAtTime(520, now + 0.08);
    gain.gain.setValueAtTime(this.volume * 0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.18);
  }

  public playRoundBanner(win: boolean) {
    const ctx = this.ensureReady();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = win ? [440, 554.4, 659.3, 880] : [392, 349.2, 293.7];
    notes.forEach((n, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(n, now + i * 0.1);
      gain.gain.setValueAtTime(this.volume * 0.35, now + i * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.1 + 0.26);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.1);
      osc.stop(now + i * 0.1 + 0.28);
    });
  }
}

export const sound = new SoundSystem();
