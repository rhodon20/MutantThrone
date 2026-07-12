class Bullet {
  constructor(x, y, angle, speed, dmg, life, color, isEnemy, size, crit = false, pierce = 0, explosive = false, explosionRadius = 0) {
    this.x = x;
    this.y = y;
    this.a = angle;
    this.spd = speed;
    this.dmg = dmg;
    this.life = life;
    this.color = color;
    this.isEnemy = isEnemy;
    this.size = size;
    this.crit = crit;
    this.pierce = pierce;
    this.explosive = explosive;
    this.explosionRadius = explosionRadius;
  }

  update() {
    this.x += Math.cos(this.a) * this.spd;
    this.y += Math.sin(this.a) * this.spd;
    this.life--;
    return this.life > 0;
  }

  isOffscreen(width, height) {
    return this.x < -50 || this.x > width + 50 || this.y < -50 || this.y > height + 50;
  }
}
