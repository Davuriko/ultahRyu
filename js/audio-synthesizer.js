/**
 * Audio Synthesizer & Music Box
 * Menghasilkan melodi musik romantis, suara tiup lilin, dan efek Nailong lucu
 * dengan Web Audio API murni (tanpa file eksternal yang rawan 404).
 * Juga mendukung fallback ke assets/music.mp3 jika user menyediakannya!
 */

class SoundEffects {
  constructor() {
    this.audioCtx = null;
    this.isPlayingBGM = false;
    this.bgmTimer = null;
    this.customAudio = null;

    this.checkCustomAudio();
  }

  getAudioContext() {
    if (!this.audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.audioCtx = new AudioContext();
    }
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
    return this.audioCtx;
  }

  checkCustomAudio() {
    const audio = new Audio();
    audio.src = 'assets/music.mp3';
    audio.loop = true;
    audio.addEventListener('canplaythrough', () => {
      this.customAudio = audio;
    });
  }

  // Nada melodi "Happy Birthday / Romantic Lullaby"
  playRomanticMusicBox() {
    const ctx = this.getAudioContext();
    this.isPlayingBGM = true;

    // Frekuensi nada (Hz)
    // C4=261.63, D4=293.66, E4=329.63, F4=349.23, G4=392.00, A4=440.00, B4=493.88, C5=523.25
    const notes = [
      { note: 261.63, dur: 0.35 }, // Hap-
      { note: 261.63, dur: 0.25 }, // py
      { note: 293.66, dur: 0.6  }, // Birth-
      { note: 261.63, dur: 0.6  }, // day
      { note: 349.23, dur: 0.6  }, // to
      { note: 329.63, dur: 1.1  }, // you
      { note: 0, dur: 0.3 },

      { note: 261.63, dur: 0.35 },
      { note: 261.63, dur: 0.25 },
      { note: 293.66, dur: 0.6  },
      { note: 261.63, dur: 0.6  },
      { note: 392.00, dur: 0.6  },
      { note: 349.23, dur: 1.1  },
      { note: 0, dur: 0.3 },

      { note: 261.63, dur: 0.35 },
      { note: 261.63, dur: 0.25 },
      { note: 523.25, dur: 0.6  },
      { note: 440.00, dur: 0.6  },
      { note: 349.23, dur: 0.6  },
      { note: 329.63, dur: 0.6  },
      { note: 293.66, dur: 1.0  },
      { note: 0, dur: 0.3 },

      { note: 466.16, dur: 0.35 },
      { note: 466.16, dur: 0.25 },
      { note: 440.00, dur: 0.6  },
      { note: 349.23, dur: 0.6  },
      { note: 392.00, dur: 0.6  },
      { note: 349.23, dur: 1.4  },
      { note: 0, dur: 0.8 }
    ];

    let noteIdx = 0;

    const playNext = () => {
      if (!this.isPlayingBGM) return;

      const item = notes[noteIdx];
      if (item.note > 0) {
        this.playPluckNote(item.note, item.dur * 0.9);
      }

      noteIdx = (noteIdx + 1) % notes.length;
      this.bgmTimer = setTimeout(playNext, item.dur * 1000);
    };

    playNext();
  }

  // Suara Music Box (Celeste / Kalimba lembut)
  playPluckNote(freq, dur = 0.5) {
    try {
      const ctx = this.getAudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      // Harmonik kedua lembut untuk efek gemerlap musik box
      const oscHarmonic = ctx.createOscillator();
      const gainHarmonic = ctx.createGain();
      oscHarmonic.type = 'triangle';
      oscHarmonic.frequency.setValueAtTime(freq * 2, ctx.currentTime);

      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);

      gainHarmonic.gain.setValueAtTime(0.001, ctx.currentTime);
      gainHarmonic.gain.exponentialRampToValueAtTime(0.05, ctx.currentTime + 0.015);
      gainHarmonic.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur * 0.6);

      osc.connect(gain);
      oscHarmonic.connect(gainHarmonic);
      gain.connect(ctx.destination);
      gainHarmonic.connect(ctx.destination);

      osc.start();
      oscHarmonic.start();
      osc.stop(ctx.currentTime + dur);
      oscHarmonic.stop(ctx.currentTime + dur);
    } catch (e) {
      // Audio autoplay policy fallback
    }
  }

  toggleMusic() {
    if (this.customAudio) {
      if (this.isPlayingBGM) {
        this.customAudio.pause();
        this.isPlayingBGM = false;
      } else {
        this.customAudio.play().then(() => {
          this.isPlayingBGM = true;
        }).catch(() => {
          this.playRomanticMusicBox();
        });
      }
      return this.isPlayingBGM;
    }

    if (this.isPlayingBGM) {
      this.isPlayingBGM = false;
      if (this.bgmTimer) clearTimeout(this.bgmTimer);
    } else {
      this.playRomanticMusicBox();
    }
    return this.isPlayingBGM;
  }

  // Efek Pop Lucu (saat tap tombol / Nailong)
  playPop() {
    try {
      const ctx = this.getAudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(580, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.09);

      gain.gain.setValueAtTime(0.25, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.09);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.1);
    } catch (e) {}
  }

  // Efek Tiup Lilin (desis lembut + ding bahagia)
  playBlowCandle() {
    try {
      const ctx = this.getAudioContext();
      // Desisan angin tiupan
      const bufferSize = ctx.sampleRate * 0.4;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 800;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      noise.start();

      // Diikuti ding lonceng bahagia setelah tiup
      setTimeout(() => {
        this.playCelebrationFanfare();
      }, 300);
    } catch (e) {}
  }

  // Fanfare perayaan berkilau
  playCelebrationFanfare() {
    try {
      const chords = [523.25, 659.25, 783.99, 1046.50]; // C, E, G, High C
      chords.forEach((freq, idx) => {
        setTimeout(() => {
          this.playPluckNote(freq, 0.8);
        }, idx * 100);
      });
    } catch (e) {}
  }

  // Suara lucu Nailong (squeak gemoy)
  playNailongSqueak() {
    try {
      const ctx = this.getAudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(400, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1100, ctx.currentTime + 0.08);
      osc.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.16);

      gain.gain.setValueAtTime(0.25, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.17);
    } catch (e) {}
  }
}

window.soundFx = new SoundEffects();
