class Prop {
  constructor(x, y, w, h, type) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.type = type;
    this.hp = type === 'wall' ? 100 : 50;
    this.maxHp = this.hp;
    this.destructible = true;
  }

  damage(amount) {
    if (!this.destructible) return false;
    this.hp -= amount;
    return this.hp <= 0;
  }
}
