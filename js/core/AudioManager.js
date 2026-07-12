class AudioManager {
  constructor() {
    this.initialized = false;
    this.muted = false;
    this.synths = {};
    this.lastSfxAt = 0;
  }

  async init() {
    if (this.initialized) return;
    try {
      await Tone.start();
      Tone.Destination.volume.value = 0;
      this.initialized = true;
      this.createSynths();
    } catch (e) {
      console.warn('Audio init warning:', e);
    }
  }

  createSynths() {
    this.synths.shoot = new Tone.MonoSynth({
      oscillator: { type: "triangle" },
      filter: { Q: 1.2, type: "lowpass", rolloff: -24 },
      envelope: { attack: 0.003, decay: 0.08, sustain: 0.02, release: 0.06 },
      filterEnvelope: { attack: 0.001, decay: 0.09, sustain: 0, release: 0.04, baseFrequency: 220, octaves: 2.2 }
    }).toDestination();
    this.synths.shoot.volume.value = -15;

    this.synths.shotgun = new Tone.NoiseSynth({
      noise: { type: "pink" },
      envelope: { attack: 0.001, decay: 0.08, sustain: 0, release: 0.04 }
    }).toDestination();
    this.synths.shotgun.volume.value = -18;

    this.synths.laser = new Tone.Synth({
      oscillator: { type: "sine" },
      envelope: { attack: 0.001, decay: 0.04, sustain: 0, release: 0.02 }
    }).toDestination();
    this.synths.laser.volume.value = -18;

    this.synths.explosive = new Tone.NoiseSynth({
      noise: { type: "brown" },
      envelope: { attack: 0.01, decay: 0.3, sustain: 0, release: 0.2 }
    }).toDestination();
    this.synths.explosive.volume.value = -16;

    this.synths.enemyShoot = new Tone.Synth({
      oscillator: { type: "triangle" },
      envelope: { attack: 0.008, decay: 0.12, sustain: 0, release: 0.07 }
    }).toDestination();
    this.synths.enemyShoot.volume.value = -19;

    this.synths.hit = new Tone.MembraneSynth({
      pitchDecay: 0.05,
      octaves: 5,
      oscillator: { type: "sine" },
      envelope: { attack: 0.001, decay: 0.2, sustain: 0, release: 0.1 }
    }).toDestination();
    this.synths.hit.volume.value = -10;

    this.synths.exp = new Tone.NoiseSynth({
      noise: { type: "brown" },
      envelope: { attack: 0.01, decay: 0.4, sustain: 0, release: 0.3 }
    }).toDestination();
    this.synths.exp.volume.value = -14;

    this.synths.pickup = new Tone.Synth({
      oscillator: { type: "triangle" },
      envelope: { attack: 0.01, decay: 0.1, sustain: 0.1, release: 0.5 }
    }).toDestination();
    this.synths.pickup.volume.value = -12;

    this.synths.heal = new Tone.Synth({
      oscillator: { type: "sine" },
      envelope: { attack: 0.1, decay: 0.5, sustain: 0.2, release: 1 }
    }).toDestination();
    this.synths.heal.volume.value = -10;

    this.synths.melee = new Tone.NoiseSynth({
      noise: { type: "pink" },
      envelope: { attack: 0.005, decay: 0.1, sustain: 0, release: 0.05 }
    }).toDestination();
    this.synths.melee.volume.value = -12;

    this.synths.levelUp = new Tone.Synth({
      oscillator: { type: "sawtooth" },
      envelope: { attack: 0.05, decay: 0.3, sustain: 0.1, release: 0.5 }
    }).toDestination();
    this.synths.levelUp.volume.value = -10;

    this.synths.ability = new Tone.Synth({
      oscillator: { type: "square" },
      envelope: { attack: 0.01, decay: 0.15, sustain: 0, release: 0.1 }
    }).toDestination();
    this.synths.ability.volume.value = -14;
  }

  canPlaySfx(minMs = 45) {
    const now = Date.now();
    if (now - this.lastSfxAt >= minMs) {
      this.lastSfxAt = now;
      return true;
    }
    return false;
  }

  playPlayerShot(weaponType) {
    if (this.muted || !this.initialized || !this.canPlaySfx(20)) return;
    try {
      if (weaponType === 'shell') {
        this.synths.shotgun.triggerAttackRelease("32n");
      } else if (weaponType === 'energy') {
        this.synths.laser.triggerAttackRelease("C5", "32n");
      } else if (weaponType === 'explosive') {
        this.synths.explosive.triggerAttackRelease("16n");
      } else {
        this.synths.shoot.triggerAttackRelease("A2", "32n");
      }
    } catch (e) {}
  }

  playEnemyShoot() {
    if (this.muted || !this.initialized || !this.canPlaySfx()) return;
    try {
      this.synths.enemyShoot.triggerAttackRelease("G2", "32n");
    } catch (e) {}
  }

  playHit() {
    if (this.muted || !this.initialized || !this.canPlaySfx()) return;
    try {
      this.synths.hit.triggerAttackRelease("C2", "32n");
    } catch (e) {}
  }

  playExplosion() {
    if (this.muted || !this.initialized || !this.canPlaySfx()) return;
    try {
      this.synths.exp.triggerAttackRelease("16n");
    } catch (e) {}
  }

  playPickup(isRare = false) {
    if (this.muted || !this.initialized) return;
    try {
      this.synths.pickup.triggerAttackRelease(isRare ? "G5" : "C4", "16n");
    } catch (e) {}
  }

  playHeal() {
    if (this.muted || !this.initialized) return;
    try {
      this.synths.heal.triggerAttackRelease("E5", "8n");
    } catch (e) {}
  }

  playMelee() {
    if (this.muted || !this.initialized) return;
    try {
      this.synths.melee.triggerAttackRelease("8n");
    } catch (e) {}
  }

  playLevelUp() {
    if (this.muted || !this.initialized) return;
    try {
      this.synths.levelUp.triggerAttackRelease('C5', '4n');
    } catch (e) {}
  }

  playAbility() {
    if (this.muted || !this.initialized) return;
    try {
      this.synths.ability.triggerAttackRelease('E4', '8n');
    } catch (e) {}
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.initialized) {
      Tone.Destination.mute = this.muted;
    }
    return this.muted;
  }

  setMasterVolume(vol) {
    if (this.initialized) {
      Tone.Destination.volume.value = vol;
    }
  }
}
