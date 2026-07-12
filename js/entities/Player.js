class Player {
  constructor(x, y, charKey, isMobile = false) {
    const charData = CHARACTERS[charKey];
    this.x = x;
    this.y = y;
    this.r = 14;
    this.hp = Math.floor(charData.hp);
    this.maxHp = Math.floor(charData.hp);
    this.xp = 0;
    this.lvl = 1;
    this.nextXp = 50;
    this.speed = 3.5 * charData.spd;
    this.weaponSlots = [null, null];
    this.currentSlot = 0;
    this.weapon = 'revolver';
    this.weaponSlots[0] = 'revolver';
    this.ammo = {
      bullet: Math.floor(120 * (charData.ammoMult || 1)),
      shell: Math.floor(25 * (charData.ammoMult || 1)),
      energy: Math.floor(25 * (charData.ammoMult || 1)),
      explosive: Math.floor(10 * (charData.ammoMult || 1))
    };
    this.vx = 0;
    this.vy = 0;
    this.char = charKey;
    this.iframe = 0;
    this.angle = 0;
    this.reload = 0;
    this.score = 0;
    this.damageReduction = charData.damageReduction || 0;
    this.plasmaBonus = 1;
    this.dodgeChance = charData.dodge || 0;
    this.damageMult = charData.dmgMul || 1;
    this.critChance = 0.05;
    this.critMult = 1.8;
    this.pierceChance = 0;
    this.ammoSaveChance = 0;
    this.extraProjectileChance = 0;
    this.lifeSteal = 0;
    this.bulletSizeMult = 1;
    this.spreadMult = 1;
    this.energySpeedMult = 1;
    this.regenRate = 0;
    this.ability = charData.ability || null;
    this.abilityCooldown = ABILITIES[this.ability]?.cooldown || 5;
    this.abilityTimer = 0;
    this.__reloadMul = charData.reloadMul || 1;
    this.__frenzyActive = 0;
    this.__smokeActive = 0;
    this.__shieldActive = 0;
    this.isMobile = isMobile;
    
    // Stats base para tracking
    this.baseStats = {
      maxHp: charData.hp,
      speed: 3.5 * charData.spd,
      damageMult: charData.dmgMul || 1,
      damageReduction: charData.damageReduction || 0,
      dodgeChance: charData.dodge || 0,
      critChance: 0.05,
      critMult: 1.8,
      reloadMul: charData.reloadMul || 1
    };
  }

  switchSlot(slot) {
    if (slot >= 0 && slot <= 1 && this.weaponSlots[slot]) {
      this.currentSlot = slot;
      this.weapon = this.weaponSlots[slot];
    }
  }

  nextSlot() {
    if (this.weaponSlots[1]) {
      this.switchSlot(this.currentSlot === 0 ? 1 : 0);
    }
  }

  hasEmptySlot() {
    return this.weaponSlots[0] === null || this.weaponSlots[1] === null;
  }

  equipWeapon(weaponKey) {
    if (this.weaponSlots[0] === null) {
      this.weaponSlots[0] = weaponKey;
      this.weapon = weaponKey;
      this.currentSlot = 0;
      return 'equipped';
    } else if (this.weaponSlots[1] === null) {
      this.weaponSlots[1] = weaponKey;
      return 'equipped';
    }
    return 'full';
  }

  replaceSlot(slot, weaponKey) {
    this.weaponSlots[slot] = weaponKey;
    if (this.currentSlot === slot) {
      this.weapon = weaponKey;
    }
  }

  update(input, width, height, props, lootChests) {
    const { mx, my } = input.getMovement();
    this.x += mx * this.speed;
    this.y += my * this.speed;

    this.x = Math.max(25, Math.min(width - 25, this.x));
    this.y = Math.max(25, Math.min(height - 25, this.y));

    [...props, ...lootChests].forEach(p => {
      if (Collision.rectCircle(p, this)) {
        const dx = this.x - (p.x + p.w / 2);
        const dy = this.y - (p.y + p.h / 2);
        const push = 3;
        if (Math.abs(dx) > Math.abs(dy)) {
          this.x += Math.sign(dx) * push;
        } else {
          this.y += Math.sign(dy) * push;
        }
      }
    });

    if (this.reload > 0) this.reload--;
    if (this.iframe > 0) this.iframe--;
    if (this.abilityTimer > 0) this.abilityTimer--;
    if (this.__frenzyActive > 0) this.__frenzyActive--;
    if (this.__smokeActive > 0) this.__smokeActive--;
    if (this.__shieldActive > 0) this.__shieldActive--;

    if (this.regenRate > 0 && this.hp < this.maxHp) {
      this.hp = Math.min(this.maxHp, this.hp + this.regenRate / 60);
    }
  }

  takeDamage(amount) {
    if (this.iframe > 0) return false;

    if (this.dodgeChance > 0 && Math.random() < this.dodgeChance) {
      this.iframe = 10;
      return 'dodged';
    }

    const reduced = Math.max(1, Math.round(amount * (1 - (this.damageReduction || 0))));
    this.hp -= reduced;
    // Más iframe en móvil para dar más tiempo de reacción
    this.iframe = this.isMobile ? 40 : 25;

    if (this.hp <= 0) {
      this.hp = 0;
      return 'dead';
    }
    return 'hit';
  }

  canShoot() {
    return this.reload <= 0;
  }

  useAbility() {
    if (this.abilityTimer > 0 || !this.ability) return false;
    this.abilityTimer = this.abilityCooldown * 60;
    return true;
  }

  getReloadMultiplier() {
    let mul = this.__reloadMul || 1;
    if (this.__frenzyActive > 0) mul *= 0.33;
    return mul;
  }

  isVisible() {
    return this.__smokeActive <= 0;
  }
  
  getStats() {
    return {
      maxHp: {
        base: this.baseStats.maxHp,
        current: this.maxHp,
        change: this.maxHp - this.baseStats.maxHp,
        percent: ((this.maxHp / this.baseStats.maxHp - 1) * 100).toFixed(0)
      },
      speed: {
        base: this.baseStats.speed,
        current: this.speed,
        change: this.speed - this.baseStats.speed,
        percent: ((this.speed / this.baseStats.speed - 1) * 100).toFixed(0)
      },
      damage: {
        base: this.baseStats.damageMult,
        current: this.damageMult,
        change: this.damageMult - this.baseStats.damageMult,
        percent: ((this.damageMult - 1) * 100).toFixed(0)
      },
      damageReduction: {
        base: this.baseStats.damageReduction,
        current: this.damageReduction,
        change: this.damageReduction - this.baseStats.damageReduction,
        percent: (this.damageReduction * 100).toFixed(0)
      },
      dodge: {
        base: this.baseStats.dodgeChance,
        current: this.dodgeChance,
        change: this.dodgeChance - this.baseStats.dodgeChance,
        percent: (this.dodgeChance * 100).toFixed(0)
      },
      critChance: {
        base: this.baseStats.critChance,
        current: this.critChance,
        change: this.critChance - this.baseStats.critChance,
        percent: (this.critChance * 100).toFixed(0)
      },
      critMult: {
        base: this.baseStats.critMult,
        current: this.critMult,
        change: this.critMult - this.baseStats.critMult,
        percent: ((this.critMult - 1) * 100).toFixed(0)
      },
      reloadSpeed: {
        base: this.baseStats.reloadMul,
        current: this.__reloadMul,
        change: this.__reloadMul - this.baseStats.reloadMul,
        percent: ((1 - this.__reloadMul) * 100).toFixed(0)
      },
      pierceChance: {
        base: 0,
        current: this.pierceChance,
        change: this.pierceChance,
        percent: (this.pierceChance * 100).toFixed(0)
      },
      lifeSteal: {
        base: 0,
        current: this.lifeSteal,
        change: this.lifeSteal,
        percent: (this.lifeSteal * 100).toFixed(0)
      }
    };
  }
}
