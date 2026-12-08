/**
 * Web Audio Gamelan & SFX Synthesizer
 * Media Pembelajaran Interaktif Seni Malangan (HTML5 Storyline 3 Engine)
 * Menghasilkan bunyi gamelan Slendro/Pelog secara offline tanpa ketergantungan file eksternal,
 * serta mendukung pemutaran MP3 lokal apabila file audio asli ditambahkan di folder assets/audio/.
 */
(function (global) {
  'use strict';

  const GamelanAudio = {
    ctx: null,
    bgEnabled: true,
    bgSrc: 'assets/audio/backsound-gamelan.mp3',
    bgAudio: null,
    bgVolume: 0.26,
    bgTimer: null,
    bgFallbackMode: false,
    bapangTimer: null,
    bapangPlaying: false,
    bapangBeat: 0,
    onBeatCallback: null,
    onBapangEndCallback: null,
    bapangBarsPlayed: 0,
    maxBapangBeats: 64, // ~56 seconds full cycle at 68 BPM

    ensureCtx() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx();
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    },

    // Helper: metallic Javanese bronze bar/kettle tone with natural inharmonic shimmer
    playBronze(freq, duration = 1.4, volume = 0.16, shimmer = 2.02, attack = 0.008) {
      const ctx = this.ensureCtx();
      if (!ctx) return;

      const now = ctx.currentTime;
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, now);
      master.gain.linearRampToValueAtTime(volume, now + attack);
      master.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      master.connect(ctx.destination);

      const partials = [
        { ratio: 1.0, amp: 1.0, decay: duration },
        { ratio: shimmer, amp: 0.45, decay: duration * 0.65 },
        { ratio: 3.14, amp: 0.18, decay: duration * 0.35 }
      ];

      partials.forEach(p => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq * p.ratio, now);
        g.gain.setValueAtTime(p.amp, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + p.decay);
        osc.connect(g);
        g.connect(master);
        osc.start(now);
        osc.stop(now + duration + 0.05);
      });
    },

    // Helper: deep gong / kempul with warm ombak (beating wave)
    playDeepGong(freq = 92, duration = 3.2, volume = 0.24) {
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime;

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.001, now);
      master.gain.linearRampToValueAtTime(volume, now + 0.04);
      master.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      master.connect(ctx.destination);

      // Two slightly detuned fundamentals create authentic Javanese "ombak" shimmer
      [freq, freq + 1.8, freq * 2.01].forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = idx === 2 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(f, now);
        osc.frequency.exponentialRampToValueAtTime(f * 0.985, now + duration);
        g.gain.setValueAtTime(idx === 2 ? 0.22 : 0.7, now);
        osc.connect(g);
        g.connect(master);
        osc.start(now);
        osc.stop(now + duration + 0.05);
      });
    },

    // Helper: Kendang skin drum hit (tak / dung / dlang)
    playKendang(type = 'dung', volume = 0.25) {
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';

      if (type === 'tak') {
        osc.frequency.setValueAtTime(360, now);
        osc.frequency.exponentialRampToValueAtTime(160, now + 0.09);
        g.gain.setValueAtTime(volume * 0.85, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.12);
      } else {
        osc.frequency.setValueAtTime(145, now);
        osc.frequency.exponentialRampToValueAtTime(68, now + 0.24);
        g.gain.setValueAtTime(volume, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.28);
      }
    },

    playKenongClick() {
      this.playBronze(587.33, 0.35, 0.09, 2.0, 0.004);
    },

    playGong() {
      this.playDeepGong(88, 3.0, 0.22);
    },

    playCorrect() {
      // Joyful Slendro ascending motif (1 - 2 - 3 - 5)
      const notes = [392, 440, 523.25, 659.25];
      notes.forEach((n, i) => {
        setTimeout(() => this.playBronze(n, 0.7, 0.13), i * 95);
      });
    },

    playWrong() {
      // Soft wooden gamelan tap (friendly, non-punitive for 5th graders)
      this.playKendang('tak', 0.14);
      setTimeout(() => this.playBronze(261.63, 0.35, 0.06, 1.5), 90);
    },

    playInstrument(inst) {
      switch (inst) {
        case 'saron':
          this.playBronze(523.25, 1.0, 0.18, 2.04);
          setTimeout(() => this.playBronze(587.33, 0.9, 0.15, 2.04), 180);
          setTimeout(() => this.playBronze(659.25, 1.1, 0.17, 2.04), 360);
          break;
        case 'demung':
          this.playBronze(261.63, 1.5, 0.22, 2.01);
          setTimeout(() => this.playBronze(293.66, 1.4, 0.19, 2.01), 240);
          break;
        case 'kendang':
          this.playKendang('dung', 0.28);
          setTimeout(() => this.playKendang('tak', 0.22), 160);
          setTimeout(() => this.playKendang('dung', 0.25), 320);
          setTimeout(() => this.playKendang('tak', 0.22), 450);
          break;
        case 'kenong':
          this.playBronze(440, 1.9, 0.2, 1.98);
          break;
        case 'kempul':
          this.playDeepGong(130.81, 2.4, 0.24);
          break;
        default:
          this.playKenongClick();
      }
    },

    ensureBgAudio() {
      if (this.bgFallbackMode || typeof Audio === 'undefined') return null;
      if (!this.bgAudio) {
        const audio = new Audio(this.bgSrc);
        audio.loop = true;
        audio.preload = 'auto';
        audio.volume = this.bgVolume;
        audio.addEventListener('error', () => {
          this.bgFallbackMode = true;
          this.bgAudio = null;
          if (this.bgEnabled && !this.bapangPlaying) {
            this.startSynthBgLoop();
          }
        });
        this.bgAudio = audio;
      }
      return this.bgAudio;
    },

    startSynthBgLoop() {
      if (!this.bgEnabled || this.bgTimer || this.bapangPlaying) return;
      const melody = [392, 0, 440, 523.25, 0, 440, 392, 329.63, 293.66, 0, 329.63, 392];
      let step = 0;
      this.bgTimer = setInterval(() => {
        if (!this.bgEnabled || this.bapangPlaying) return;
        const freq = melody[step % melody.length];
        if (freq > 0) {
          this.playBronze(freq, 1.3, 0.04, 2.01, 0.02);
        }
        if (step % 12 === 0) {
          this.playDeepGong(110, 2.6, 0.05);
        }
        step++;
      }, 780);
    },

    // Backsound MP3 gamelan Jawa (fallback ke sintetis Slendro bila gagal dimuat)
    startBgMusic() {
      if (!this.bgEnabled || this.bapangPlaying) return;
      const audio = this.ensureBgAudio();
      if (audio) {
        if (this.bgTimer) {
          clearInterval(this.bgTimer);
          this.bgTimer = null;
        }
        audio.volume = this.bgVolume;
        if (audio.paused) {
          const p = audio.play();
          if (p && typeof p.catch === 'function') {
            p.catch(() => {});
          }
        }
        return;
      }
      this.startSynthBgLoop();
    },

    stopBgMusic() {
      if (this.bgAudio && !this.bgAudio.paused) {
        this.bgAudio.pause();
      }
      if (this.bgTimer) {
        clearInterval(this.bgTimer);
        this.bgTimer = null;
      }
    },

    setBgEnabled(enabled) {
      this.bgEnabled = enabled;
      if (enabled) {
        this.startBgMusic();
      } else {
        this.stopBgMusic();
      }
    },

    // Gending Bapang Malang (~68 BPM -> ~441ms per eighth-note step, energetic & strong)
    startBapang(onBeat, onEnd) {
      this.stopBapang();
      this.stopBgMusic();
      this.bapangPlaying = true;
      this.onBeatCallback = onBeat || null;
      this.onBapangEndCallback = onEnd || null;

      // 16-beat Javanese gongan cycle
      const saronLine = [523.25, 587.33, 523.25, 440, 392, 440, 523.25, 587.33, 659.25, 587.33, 523.25, 440, 392, 440, 392, 329.63];
      const stepMs = Math.round((60 / 68) * 1000 / 2); // ~441ms

      const tick = () => {
        if (!this.bapangPlaying) return;
        const idx = this.bapangBeat % 16;

        // Saron & Demung
        this.playBronze(saronLine[idx], 0.65, 0.14, 2.03);
        if (idx % 2 === 0) {
          this.playBronze(saronLine[idx] / 2, 1.0, 0.14, 2.0);
        }

        // Energetic Kendang Bapang pattern
        if (idx % 4 === 0 || idx === 6 || idx === 14) {
          this.playKendang('dung', 0.24);
        } else if (idx % 2 === 1) {
          this.playKendang('tak', 0.18);
        }

        // Kenong on beats 4, 8, 12
        if (idx === 4 || idx === 8 || idx === 12) {
          this.playBronze(440, 1.5, 0.15, 1.98);
        }

        // Kempul on 6, 10, 14
        if (idx === 6 || idx === 10 || idx === 14) {
          this.playDeepGong(130.81, 1.8, 0.18);
        }

        // Gong Ageng on beat 0 (start of repeating cycle!)
        if (idx === 0) {
          this.playDeepGong(87.31, 3.0, 0.25);
        }

        if (this.onBeatCallback) {
          this.onBeatCallback(this.bapangBeat, this.maxBapangBeats);
        }

        this.bapangBeat++;
        if (this.bapangBeat >= this.maxBapangBeats) {
          this.bapangBeat = 0;
          this.stopBapang();
          if (this.onBapangEndCallback) this.onBapangEndCallback();
        }
      };

      tick();
      this.bapangTimer = setInterval(tick, stepMs);
    },

    stopBapang(resumeBg = false) {
      this.bapangPlaying = false;
      if (this.bapangTimer) {
        clearInterval(this.bapangTimer);
        this.bapangTimer = null;
      }
      if (resumeBg && this.bgEnabled) {
        this.startBgMusic();
      }
    },

    resetBapang() {
      this.bapangBeat = 0;
      this.stopBapang();
    }
  };

  global.GamelanAudio = GamelanAudio;
})(window);
