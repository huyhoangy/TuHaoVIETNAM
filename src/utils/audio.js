// Web Audio API Ambient Heroic Soundscape Generator (Âm hưởng Hào khí Việt Nam)
class HistoryAudioEngine {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.intervalId = null;
    this.masterGain = null;
  }

  init() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContext();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.15, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Tiếng chuông đồng / khánh đồng cổ kính vang vọng
  playBell(freq = 440, duration = 3.5) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    
    // Fundamental oscillator
    const osc1 = this.ctx.createOscillator();
    const gain1 = this.ctx.createGain();
    
    // Harmonic overtone
    const osc2 = this.ctx.createOscillator();
    const gain2 = this.ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 1.5, now);

    gain1.gain.setValueAtTime(0.3, now);
    gain1.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    gain2.gain.setValueAtTime(0.1, now);
    gain2.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.7);

    osc1.connect(gain1);
    osc2.connect(gain2);

    gain1.connect(this.masterGain);
    gain2.connect(this.masterGain);

    osc1.start(now);
    osc2.start(now);

    osc1.stop(now + duration);
    osc2.stop(now + duration);
  }

  // Tiếng nhịp trống đồng / trống trận hùng tráng
  playDrumBeat(freq = 90, duration = 0.8) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(30, now + duration);

    gain.gain.setValueAtTime(0.5, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + duration);
  }

  startAmbient() {
    this.init();
    this.isPlaying = true;
    
    // Ngũ cung Việt Nam: C - D - E - G - A (Hò - Xự - Xang - Xê - Cống)
    // Tần số tương ứng: 261.63, 293.66, 329.63, 392.00, 440.00, 523.25
    const pentatonic = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 659.25];
    let beatCount = 0;

    // Chơi ngay nốt đầu
    this.playBell(392.00, 4.0);
    this.playDrumBeat(85, 1.2);

    this.intervalId = setInterval(() => {
      if (!this.isPlaying) return;
      
      beatCount++;
      // Nhịp trống đồng
      if (beatCount % 2 === 0) {
        this.playDrumBeat(80, 1.0);
      }
      
      // Giai điệu ngũ cung thanh thoát vang vọng
      if (beatCount % 3 === 0) {
        const randomNote = pentatonic[Math.floor(Math.random() * pentatonic.length)];
        this.playBell(randomNote, 3.5);
      }

      if (beatCount % 7 === 0) {
        this.playBell(523.25, 4.5);
      }
    }, 1800);
  }

  stopAmbient() {
    this.isPlaying = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  toggle() {
    if (this.isPlaying) {
      this.stopAmbient();
      return false;
    } else {
      this.startAmbient();
      return true;
    }
  }
}

export const audioEngine = new HistoryAudioEngine();
