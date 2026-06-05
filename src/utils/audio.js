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
      if (navigator.vibrate) {
        navigator.vibrate(500);
      }
      this.intervalId = setInterval(() => {
        if (this.onPulseCallback) {
          this.onPulseCallback();
        }
        if (navigator.vibrate) {
          navigator.vibrate(500);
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
    if (navigator.vibrate) {
      navigator.vibrate(0);
    }
    this.onPulseCallback = null;
  }
}

export const emergencyChime = new EmergencyChime();
