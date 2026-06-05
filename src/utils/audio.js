class EmergencyChime {
  constructor() {
    this.audioCtx = null;
    this.isPlaying = false;
    this.intervalId = null;
    this.onPulseCallback = null;
  }

  init() {
    if (!this.audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      this.audioCtx = new AudioContextClass();
    }
    if (this.audioCtx.state === "suspended") {
      this.audioCtx.resume();
    }
  }

  playPulse(time) {
    if (!this.audioCtx) return;

    const playNote = (pitch, startTime, duration = 0.3) => {
      const osc = this.audioCtx.createOscillator();
      const subOsc = this.audioCtx.createOscillator();
      const gainNode = this.audioCtx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(pitch, startTime);

      subOsc.type = "triangle";
      subOsc.frequency.setValueAtTime(pitch * 1.5, startTime); // Perfect fifth chord layering

      gainNode.gain.setValueAtTime(0, startTime);
      gainNode.gain.linearRampToValueAtTime(0.2, startTime + 0.01);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(gainNode);
      subOsc.connect(gainNode);
      gainNode.connect(this.audioCtx.destination);

      osc.start(startTime);
      subOsc.start(startTime);

      osc.stop(startTime + duration);
      subOsc.stop(startTime + duration);
    };

    if (this.onPulseCallback) {
      this.onPulseCallback();
    }

    const now = time || this.audioCtx.currentTime;
    playNote(659.25, now, 0.4);       // Note 1 (E5)
    playNote(880.00, now + 0.15, 0.4); // Note 2 (A5)
  }

  start(onPulse) {
    this.init();
    if (this.isPlaying) return;

    this.isPlaying = true;
    this.onPulseCallback = onPulse;

    this.playPulse();

    this.intervalId = setInterval(() => {
      this.playPulse();
    }, 1500);
  }

  stop() {
    this.isPlaying = false;
    this.onPulseCallback = null;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
}

export const emergencyChime = new EmergencyChime();
