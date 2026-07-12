class Enemy {
  constructor(x, y, type, wave, isMobile = false) {
    const data = ENEMIES[type];
    this.x = x;
    this.y = y;
    this.r = data.size;
    this.hp = data.hp + wave * 3;
    this.maxHp = this.hp;
    this.type = type;
    // Enemigos más lentos en móvil
    this.spd = (data.spd + Math.random() * 0.4) * (isMobile ? 0.7 : 1);
    this.vx = 0;
    this.vy = 0;
    this.hitFlash = 0;
    // Recarga más lenta en móvil
    this.reload = (70 + Math.random() * 45) * (isMobile ? 1.5 : 1);
    this.angle = 0;
    this.isBoss = false;
    this.aiBehavior = data.behavior;
    this.attackStyle = data.attackStyle;
    this.preferredDist = data.preferredDist + Math.random() * 50;
    this.strafeDir = Math.random() > 0.5 ? 1 : -1;
    this.colorSeed = 0.85 + Math.random() * 0.35;
    this.trait = MathUtils.choice(['normal', 'agile', 'thick', 'sniper', 'panic']);
    this.modeTimer = 0;
    this.phaseSpin = Math.random() * Math.PI * 2;
    this.isMobile = isMobile;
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

    const traitSpeedMul = this.trait === 'agile' ? 1.18 : (this.trait === 'thick' ? 0.86 : 1);
    const spd = this.spd * traitSpeedMul;
    const behavior = this.aiBehavior;
    const prefDist = this.preferredDist;

    if (behavior === 'rush') {
      this.vx += nx * spd * 0.14;
      this.vy += ny * spd * 0.14;
    } else if (behavior === 'kite') {
      if (dist > prefDist + 40) { this.vx += nx * spd * 0.1; this.vy += ny * spd * 0.1; }
      if (dist < prefDist - 20) { this.vx -= nx * spd * 0.12; this.vy -= ny * spd * 0.12; }
    } else if (behavior === 'strafe') {
      if (dist > prefDist) { this.vx += nx * spd * 0.08; this.vy += ny * spd * 0.08; }
      if (dist < prefDist - 40) { this.vx -= nx * spd * 0.07; this.vy -= ny * spd * 0.07; }
      this.vx += px * 0.11 * this.strafeDir;
      this.vy += py * 0.11 * this.strafeDir;
    } else if (behavior === 'ambush') {
      if (this.modeTimer <= 0 && dist < prefDist + 130) {
        this.vx += nx * 5.8;
        this.vy += ny * 5.8;
        this.modeTimer = 44 + Math.random() * 24;
      } else {
        this.vx += nx * spd * 0.05;
        this.vy += ny * spd * 0.05;
      }
    } else if (behavior === 'turret') {
      if (dist > prefDist + 120) { this.vx += nx * spd * 0.06; this.vy += ny * spd * 0.06; }
      if (dist < prefDist - 120) { this.vx -= nx * spd * 0.05; this.vy -= ny * spd * 0.05; }
    } else if (behavior === 'flank') {
      if (dist > prefDist) { this.vx += nx * spd * 0.09; this.vy += ny * spd * 0.09; }
      this.vx += px * 0.14 * this.strafeDir;
      this.vy += py * 0.14 * this.strafeDir;
    }

    const friction = this.aiBehavior === 'ambush' ? 0.91 : 0.88;
    this.vx *= friction;
    this.vy *= friction;
    this.x += this.vx;
    this.y += this.vy;
    if (this.hitFlash > 0) this.hitFlash--;

    return { dist, nx, ny };
  }

  shouldShoot() {
    // Menos probabilidad de disparar en móvil
    const baseShootChance = (this.aiBehavior === 'turret' || this.aiBehavior === 'kite') ? 0.95 : 0.75;
    const shootChance = this.isMobile ? baseShootChance * 0.6 : baseShootChance;
    return this.reload <= 0 && Math.random() < shootChance;
  }

  getReloadTime() {
    const traitReloadMul = this.trait === 'sniper' ? 0.78 : (this.trait === 'panic' ? 0.88 : 1);
    // Recarga más lenta en móvil
    const mobileMul = this.isMobile ? 1.5 : 1;
    return (62 + Math.random() * 34) * traitReloadMul * mobileMul;
  }
}
