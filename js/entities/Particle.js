class Particle {
  constructor(x, y, vx, vy, life, color, size, glow = false) {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.life = life;
    this.maxLife = life;
    this.color = color;
    this.size = size;
    this.glow = glow;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vx *= 0.98;
    this.vy *= 0.98;
    this.life--;
    return this.life > 0;
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);

    if (this.glow) {
      ctx.shadowBlur = 8;
      ctx.shadowColor = this.color;
    }

    ctx.globalAlpha = this.life / this.maxLife;
    ctx.fillStyle = this.color;

    if (Math.random() > 0.85) {
      ctx.fillStyle = '#ffffff';
    }

    ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
    ctx.restore();
  }
}
