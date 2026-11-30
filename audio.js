// Procedural Web Audio Synthesizer: Prime laser shots, Prime finisher chime, equip sounds, ping, abilities

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.volume = 0.45;
    this.noiseBuffer = null;
  }

  init() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      const sr = this.ctx.sampleRate;
      const buf = this.ctx.createBuffer(1, sr, sr);
      const data = buf.getChannelData(0);
      for (let i = 0; i < sr; i++) data[i] = Math.random() * 2 - 1;
      this.noiseBuffer = buf;
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  playGunshot(weaponId, dist = 0, isPrime = false) {
    if (this.muted || !this.ctx) return;
    const atten = Math.max(0.05, 1 / (1 + dist * 0.09));
    const now = this.ctx.currentTime;

    if (weaponId === 'knife') {
      this.noiseBurst(now, 0.09, 1400, 'bandpass', 0.20 * atten);
      if (isPrime) this.tone(now, 950, 420, 0.09, 'sine', 0.14 * atten);
      return;
    }
    if (weaponId === 'bladestorm') {
      this.tone(now, 1400, 520, 0.09, 'triangle', 0.25 * atten);
      this.noiseBurst(now, 0.06, 2800, 'highpass', 0.14 * atten);
      return;
    }

    const isSilenced = weaponId === 'phantom' || weaponId === 'spectre';
    const isSniper = weaponId === 'operator';
    const isHeavy = weaponId === 'vandal' || weaponId === 'sheriff';

    const dur = isSniper ? 0.34 : isHeavy ? 0.16 : isSilenced ? 0.09 : 0.12;
    const freq = isSniper ? 380 : isSilenced ? 950 : isHeavy ? 620 : 800;
    const vol = (isSniper ? 0.55 : isSilenced ? 0.26 : 0.40) * this.volume * atten;

    this.noiseBurst(now, dur, freq, isSilenced ? 'bandpass' : 'lowpass', vol);
    this.tone(now, isSniper ? 160 : isHeavy ? 210 : 280, 48, dur * 0.8, 'sawtooth', vol * 0.65);

    if (isPrime) {
      // Signature Prime crystalline laser-pew layer
      this.tone(now, isSniper ? 1400 : 2100, isSniper ? 260 : 520, dur * 0.85, 'sine', vol * 0.6);
      this.tone(now, 1180, 380, dur * 0.55, 'triangle', vol * 0.35);
    }
  }

  playEquip(weaponId, isPrime = false) {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    if (weaponId === 'knife') {
      this.noiseBurst(now, 0.09, 1900, 'bandpass', 0.18 * this.volume);
      if (isPrime) {
        this.tone(now + 0.03, 1200, 1800, 0.10, 'sine', 0.12 * this.volume);
      }
      return;
    }
    // Mechanical weapon draw + bolt/slide click
    this.noiseBurst(now, 0.06, 700, 'bandpass', 0.14 * this.volume);
    this.tone(now + 0.09, 440, 620, 0.05, 'square', 0.10 * this.volume);
    this.tone(now + 0.16, 680, 920, 0.05, 'triangle', 0.12 * this.volume);
    if (isPrime) {
      this.tone(now + 0.14, 1480, 1760, 0.09, 'sine', 0.10 * this.volume);
    }
  }

  playHit(isHeadshot) {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    if (isHeadshot) {
      this.tone(now, 1550, 1950, 0.07, 'triangle', 0.38 * this.volume);
      this.noiseBurst(now, 0.06, 3200, 'highpass', 0.28 * this.volume);
    } else {
      this.tone(now, 260, 110, 0.05, 'sine', 0.22 * this.volume);
    }
  }

  playKill(streak = 1, isPrime = false) {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const baseNotes = [523.25, 587.33, 659.25, 783.99, 987.77];
    const f = baseNotes[Math.min(streak - 1, baseNotes.length - 1)];
    this.tone(now, f, f * 1.02, 0.24, 'sine', 0.35 * this.volume);
    this.tone(now + 0.05, f * 1.5, f * 1.5, 0.26, 'triangle', 0.24 * this.volume);

    if (isPrime) {
      // Prime Finisher shimmering chord + resonant bass drop
      this.tone(now, 180, 55, 0.55, 'sine', 0.32 * this.volume);
      this.tone(now + 0.06, f * 2.0, f * 2.02, 0.45, 'sine', 0.22 * this.volume);
      this.tone(now + 0.12, f * 2.5, f * 2.5, 0.48, 'triangle', 0.18 * this.volume);
    }
  }

  playAds(zoomIn) {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.tone(now, zoomIn ? 520 : 760, zoomIn ? 860 : 480, 0.06, 'sine', 0.12 * this.volume);
    this.noiseBurst(now, 0.04, 1500, 'bandpass', 0.07 * this.volume);
  }

  playPing() {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.tone(now, 1320, 1760, 0.09, 'sine', 0.22 * this.volume);
    this.tone(now + 0.05, 1760, 1760, 0.12, 'triangle', 0.15 * this.volume);
  }

  playJump() {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.noiseBurst(now, 0.06, 360, 'lowpass', 0.11 * this.volume);
  }

  playLand() {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.noiseBurst(now, 0.07, 190, 'lowpass', 0.16 * this.volume);
  }

  playReload() {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.tone(now, 620, 420, 0.05, 'square', 0.14 * this.volume);
    this.tone(now + 0.12, 780, 960, 0.05, 'square', 0.12 * this.volume);
  }

  playStep() {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.noiseBurst(now, 0.045, 240, 'lowpass', 0.09 * this.volume);
  }

  playAbility(type) {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    if (type === 'dash') {
      this.noiseBurst(now, 0.22, 1600, 'bandpass', 0.32 * this.volume);
      this.tone(now, 480, 180, 0.18, 'sine', 0.22 * this.volume);
    } else if (type === 'updraft') {
      this.noiseBurst(now, 0.25, 1100, 'bandpass', 0.28 * this.volume);
      this.tone(now, 280, 760, 0.24, 'sine', 0.24 * this.volume);
    } else if (type === 'flash') {
      this.tone(now, 900, 1750, 0.25, 'sine', 0.30 * this.volume);
    } else if (type === 'smoke') {
      this.noiseBurst(now, 0.35, 520, 'lowpass', 0.25 * this.volume);
    } else if (type === 'shock') {
      this.tone(now, 320, 90, 0.35, 'sawtooth', 0.32 * this.volume);
      this.noiseBurst(now, 0.25, 1800, 'bandpass', 0.28 * this.volume);
    } else if (type === 'telekinesis') {
      this.tone(now, 520, 260, 0.35, 'sine', 0.26 * this.volume);
      this.tone(now + 0.05, 880, 620, 0.30, 'triangle', 0.20 * this.volume);
    } else if (type === 'ult') {
      this.tone(now, 220, 660, 0.4, 'sawtooth', 0.28 * this.volume);
      this.tone(now + 0.08, 440, 880, 0.45, 'triangle', 0.25 * this.volume);
    } else {
      this.tone(now, 520, 740, 0.12, 'triangle', 0.20 * this.volume);
    }
  }

  playSpikeBeep(urgent = false) {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const freq = urgent ? 1320 : 980;
    this.tone(now, freq, freq, 0.08, 'sine', 0.26 * this.volume);
  }

  playSpikePlant() {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.tone(now, 440, 880, 0.18, 'triangle', 0.30 * this.volume);
    this.tone(now + 0.14, 660, 1100, 0.22, 'triangle', 0.28 * this.volume);
  }

  playUiClick() {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.tone(now, 950, 1150, 0.035, 'sine', 0.12 * this.volume);
  }

  tone(startTime, f1, f2, dur, type, vol) {
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f1, startTime);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, f2), startTime + dur);
    g.gain.setValueAtTime(Math.max(0.001, vol), startTime);
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);
    osc.connect(g);
    g.connect(this.ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + dur + 0.01);
  }

  noiseBurst(startTime, dur, filterFreq, filterType, vol) {
    if (!this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(filterFreq, startTime);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(Math.max(0.001, vol), startTime);
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.ctx.destination);
    src.start(startTime);
    src.stop(startTime + dur + 0.01);
  }
}

export const sound = new SoundEngine();
