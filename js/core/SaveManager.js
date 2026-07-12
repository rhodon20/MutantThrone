class SaveManager {
  constructor() {
    this.PROGRESS_KEY = 'mt_v2_progress';
    this.SETTINGS_KEY = 'mt_v2_settings';
    this.progress = { clears: 0, runs: 0, bestScore: 0, bestWave: 0 };
    this.settings = {
      masterVolume: 1,
      musicVolume: 0.7,
      sfxVolume: 1,
      aimAssist: true,
      autoShoot: true,
      joystickSize: 1,
      joystickOpacity: 0.8,
      crtEffect: true,
      screenShake: true,
      language: 'es'
    };
  }

  loadProgress() {
    try {
      const raw = localStorage.getItem(this.PROGRESS_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        this.progress.clears = Math.max(0, Number(parsed.clears) || 0);
        this.progress.runs = Math.max(0, Number(parsed.runs) || 0);
        this.progress.bestScore = Math.max(0, Number(parsed.bestScore) || 0);
        this.progress.bestWave = Math.max(0, Number(parsed.bestWave) || 0);
      }
    } catch (e) {}
  }

  saveProgress() {
    try {
      localStorage.setItem(this.PROGRESS_KEY, JSON.stringify(this.progress));
    } catch (e) {}
  }

  loadSettings() {
    try {
      const raw = localStorage.getItem(this.SETTINGS_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        Object.assign(this.settings, parsed);
      }
    } catch (e) {}
  }

  saveSettings() {
    try {
      localStorage.setItem(this.SETTINGS_KEY, JSON.stringify(this.settings));
    } catch (e) {}
  }

  isCharacterUnlocked(charKey) {
    const c = CHARACTERS[charKey];
    if (!c) return false;
    return this.progress.clears >= (c.unlockAt || 0);
  }

  unlockText(charKey) {
    const c = CHARACTERS[charKey];
    if (!c) return '';
    if (this.isCharacterUnlocked(charKey)) return 'DESBLOQUEADO';
    return `BLOQUEADO: ${c.unlockAt} VICTORIAS`;
  }

  recordRun(score, wave) {
    this.progress.runs++;
    if (score > this.progress.bestScore) this.progress.bestScore = score;
    if (wave > this.progress.bestWave) this.progress.bestWave = wave;
    this.saveProgress();
  }

  recordVictory() {
    this.progress.clears++;
    this.saveProgress();
  }
}
