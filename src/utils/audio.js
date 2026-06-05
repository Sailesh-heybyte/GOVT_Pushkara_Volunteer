class EmergencyChime {
  constructor() {
    this.audio = null;
    this.isPlaying = false;
    this.intervalId = null;
    this.onPulseCallback = null;
  }

  init() {
    if (!this.audio) {
      this.audio = new Audio("/alarm.mp3");
      this.audio.loop = true;
    }
  }

  start(onPulse) {
    this.init();
    if (this.isPlaying) return;

    this.isPlaying = true;
    this.onPulseCallback = onPulse;

    this.audio.play().catch(err => {
      console.error("Failed to play emergency chime audio:", err);
    });

    if (this.onPulseCallback) {
      this.onPulseCallback();
      this.intervalId = setInterval(() => {
        if (this.onPulseCallback) {
          this.onPulseCallback();
        }
      }, 1500);
    }
  }

  stop() {
    this.isPlaying = false;
    if (this.audio) {
      this.audio.pause();
      this.audio.currentTime = 0;
    }
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.onPulseCallback = null;
  }
}

export const emergencyChime = new EmergencyChime();
