class WaveSystem {
  constructor(isMobile = false) {
    this.wave = 1;
    this.enemiesToSpawn = 0;
    this.spawnCooldown = 0;
    this.waveTimer = 60;
    this.portal = null;
    this.boss = null;
    this.isLevelTransition = false;
    this.finalZone = 15;
    this.bossDefeated = false;
    this.missionCompleted = false;
    this.isMobile = isMobile;
  }

  startWave(width, height, biome) {
    this.isLevelTransition = false;
    // Menos enemigos en móvil para reducir caos
    const baseEnemies = 7 + Math.floor(this.wave * 3.2);
    this.enemiesToSpawn = this.isMobile ? Math.floor(baseEnemies * 0.7) : baseEnemies;
    // Spawn más lento en móvil
    this.spawnCooldown = this.isMobile ? 36 : 24;
    this.waveTimer = 60;

    if (this.wave % 3 === 0 || this.wave === this.finalZone) {
      this.spawnBoss(width, height);
    } else {
      this.boss = null;
    }
  }

  spawnBoss(width, height) {
    const isFinal = this.wave === this.finalZone;
    this.boss = new Boss(
      width * 0.5 + (Math.random() - 0.5) * 180,
      140 + Math.random() * 120,
      this.wave,
      isFinal
    );
    return this.boss;
  }

  spawnEnemy(width, height, playerX, playerY, biome) {
    const type = MathUtils.weightedChoice(
      Object.keys(biome.weights),
      Object.values(biome.weights)
    );

    let ex, ey, d, attempts = 0;
    do {
      ex = 50 + Math.random() * (width - 100);
      ey = 50 + Math.random() * (height - 100);
      d = Math.hypot(ex - playerX, ey - playerY);
      attempts++;
    } while (d < 250 && attempts < 30);

    return new Enemy(ex, ey, type, this.wave, this.isMobile);
  }

  update() {
    if (this.isLevelTransition) return;

    if (this.enemiesToSpawn > 0) {
      this.waveTimer = Math.max(0, this.waveTimer - (1 / 60));
      this.spawnCooldown--;
      if (this.spawnCooldown <= 0) {
        // Spawn más lento en móvil
        this.spawnCooldown = this.isMobile ? (24 + Math.floor(Math.random() * 24)) : (16 + Math.floor(Math.random() * 16));
        return 'spawn';
      }
    }
    return null;
  }

  enemiesSpawned() {
    if (this.enemiesToSpawn > 0) {
      this.enemiesToSpawn--;
    }
  }

  allEnemiesDead(enemies) {
    return this.enemiesToSpawn === 0 && enemies.length === 0 && !this.portal;
  }

  openPortal(width, height) {
    this.portal = {
      x: width / 2 + (Math.random() - 0.5) * 150,
      y: height / 2 + (Math.random() - 0.5) * 150,
      r: 0,
      open: false,
      pulse: 0
    };
    return this.portal;
  }

  updatePortal() {
    if (!this.portal || this.isLevelTransition) return;
    if (this.portal.r < 35) this.portal.r += 0.6;
    this.portal.open = this.portal.r >= 35;
    this.portal.pulse = (this.portal.pulse + 0.1) % (Math.PI * 2);
  }

  levelComplete() {
    if (this.isLevelTransition) return false;
    this.isLevelTransition = true;
    this.portal = null;

    if (this.wave >= this.finalZone && this.bossDefeated) {
      this.missionCompleted = true;
      return 'victory';
    }

    this.wave++;
    return 'next';
  }

  reset() {
    this.wave = 1;
    this.enemiesToSpawn = 0;
    this.spawnCooldown = 0;
    this.waveTimer = 60;
    this.portal = null;
    this.boss = null;
    this.isLevelTransition = false;
    this.bossDefeated = false;
    this.missionCompleted = false;
  }
}
