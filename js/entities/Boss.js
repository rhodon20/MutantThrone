class Boss {
  constructor(x, y, wave, isFinal = false) {
    const baseHp = isFinal ? 1200 : 650;
    this.x = x;
    this.y = y;
    this.r = isFinal ? 34 : 28;
    this.hp = baseHp + wave * 120;
    this.maxHp = this.hp;
    this.type = 'boss';
    this.spd = isFinal ? 1.5 : 1.8;
    this.vx = 0;
    this.vy = 0;
    this.hitFlash = 0;
    this.reload = 28;
    this.angle = 0;
    this.isBoss = true;
    this.isFinal = isFinal;
    this.name = isFinal ? 'REY MUTANTE' : `${MathUtils.choice(['ARCHI', 'MEGA', 'ALFA', 'VISCERAL', 'OMICRON', 'ABISMAL', 'NEXUS'])} ${MathUtils.choice(['TITAN', 'ORBE', 'COLMENA', 'GOLEM', 'QUIMERA', 'NODO', 'CUSTODIO'])}`;
    this.form = MathUtils.choice(BOSS_FORMS);
    this.movePattern = MathUtils.choice(BOSS_MOVE_PATTERNS);
    const palette = MathUtils.choice(BOSS_COLOR_PALETTES);
    this.primaryColor = palette[0];
    this.secondaryColor = palette[1];
    this.detailColor = palette[2];
    this.attackPool = MathUtils.sample(BOSS_ATTACKS, isFinal ? 8 : 5);
    this.attackCursor = 0;
    this.phaseSpin = Math.random() * Math.PI * 2;
    this.dashTimer = 0;
    this.trait = MathUtils.choice(['frenzy', 'fortress', 'sniper', 'storm']);
    this.strafeDir = Math.random() > 0.5 ? 1 : -1;
    this.modeTimer = 0;
  }

  update(playerX, playerY) {
    const dx = playerX - this.x;
    const dy = playerY - this.y;
    const dist = Math.hypot(dx, dy) || 1;
    const nx = dx / dist;
    const ny = dy / dist;
    const px = -ny;
    const py = nx;

    this.angle = Math.atan2(dy, dx);
    this.reload--;
    this.modeTimer--;
    this.phaseSpin += 0.03;

    if (this.movePattern === 'anchor') {
      this.vx += nx * 0.02 + px * 0.045 * this.strafeDir;
      this.vy += ny * 0.02 + py * 0.045 * this.strafeDir;
    } else if (this.movePattern === 'strafing') {
      this.vx += nx * 0.05 + px * 0.11 * this.strafeDir;
      this.vy += ny * 0.05 + py * 0.11 * this.strafeDir;
    } else if (this.movePattern === 'orbit') {
      const orbitSign = this.strafeDir;
      if (dist > 270) { this.vx += nx * 0.08; this.vy += ny * 0.08; }
      if (dist < 180) { this.vx -= nx * 0.06; this.vy -= ny * 0.06; }
      this.vx += px * 0.12 * orbitSign;
      this.vy += py * 0.12 * orbitSign;
    } else if (this.movePattern === 'zigzag') {
      const zig = Math.sin(Date.now() * 0.008 + this.y * 0.01);
      this.vx += nx * 0.09 + px * 0.13 * zig;
      this.vy += ny * 0.09 + py * 0.13 * zig;
    } else if (this.movePattern === 'dash') {
      this.dashTimer--;
      if (this.dashTimer <= 0) {
        this.vx += nx * 7.5;
        this.vy += ny * 7.5;
        this.dashTimer = 58 + Math.random() * 28;
      } else {
        this.vx += nx * 0.05;
        this.vy += ny * 0.05;
      }
    } else {
      this.vx += nx * 0.07;
      this.vy += ny * 0.07;
    }

    this.vx *= 0.9;
    this.vy *= 0.9;
    this.x += this.vx;
    this.y += this.vy;
    if (this.hitFlash > 0) this.hitFlash--;

    return { dist, nx, ny };
  }

  shouldAttack() {
    return this.reload <= 0;
  }

  getNextAttack() {
    const atk = this.attackPool[this.attackCursor % this.attackPool.length];
    this.attackCursor++;
    const hpPct = this.maxHp > 0 ? (this.hp / this.maxHp) : 1;
    const bossReloadMul = this.trait === 'frenzy' ? 0.76 : (this.trait === 'sniper' ? 1.12 : 1);
    let base = hpPct > 0.33 ? 44 : 32;
    if (this.trait === 'storm') base -= 8;
    if (this.trait === 'fortress') base += 12;
    this.reload = Math.max(14, base * bossReloadMul);
    return atk;
  }
}
