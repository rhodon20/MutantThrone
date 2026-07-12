class LootSystem {
  constructor() {
    this.lootChests = [];
    this.medkits = [];
    this.weaponCrates = [];
    this.ammoCrates = [];
  }

  spawnChests(wave, width, height, playerX, playerY) {
    const chests = 1 + Math.floor(wave / 2);
    for (let i = 0; i < chests; i++) {
      let x, y, valid = false;
      let attempts = 0;
      while (!valid && attempts < 20) {
        x = 60 + Math.random() * (width - 120);
        y = 60 + Math.random() * (height - 120);
        const distToPlayer = Math.hypot(x - playerX, y - playerY);
        const tooClose = this.lootChests.some(c => Math.hypot(x - (c.x + c.w / 2), y - (c.y + c.h / 2)) < 80);
        if (distToPlayer > 150 && !tooClose) valid = true;
        attempts++;
      }
      if (valid) {
        this.lootChests.push({
          x: x - 12, y: y - 12, w: 24, h: 24,
          type: Math.random() > 0.7 ? 'rare' : 'common'
        });
      }
    }
  }

  spawnWeaponCrate(wave, width, height) {
    if (wave > 1 && Math.random() < 0.8) {
      this.weaponCrates.push({
        x: 80 + Math.random() * (width - 160),
        y: 80 + Math.random() * (height - 160),
        r: 14,
        life: 3200
      });
    }
  }

  dropFromEnemy(x, y, meleeKill) {
    if (Math.random() < 0.1) {
      this.medkits.push({ x, y });
    }
    if (Math.random() < 0.12) {
      this.ammoCrates.push({
        x: x + (Math.random() - 0.5) * 20,
        y: y + (Math.random() - 0.5) * 20,
        r: 12,
        life: 1800,
        bullet: 24,
        shell: 6,
        energy: 8,
        explosive: 3
      });
    }
  }

  update(player, width, height, ui, audio) {
    for (let i = this.medkits.length - 1; i >= 0; i--) {
      const m = this.medkits[i];
      if (Math.hypot(player.x - m.x, player.y - m.y) < player.r + 12) {
        const healAmount = 40;
        player.hp = Math.min(player.hp + healAmount, player.maxHp);
        this.medkits.splice(i, 1);
        audio.playHeal();
        return { type: 'heal', amount: healAmount };
      }
    }

    for (let i = this.weaponCrates.length - 1; i >= 0; i--) {
      const c = this.weaponCrates[i];
      c.life--;
      if (Math.hypot(player.x - c.x, player.y - c.y) < player.r + c.r + 4) {
        const weaponKeys = Object.keys(WEAPONS);
        player.weapon = weaponKeys[Math.floor(Math.random() * weaponKeys.length)];
        this.weaponCrates.splice(i, 1);
        return { type: 'weapon', weapon: player.weapon };
      } else if (c.life <= 0) {
        this.weaponCrates.splice(i, 1);
      }
    }

    for (let i = this.ammoCrates.length - 1; i >= 0; i--) {
      const c = this.ammoCrates[i];
      c.life--;
      if (Math.hypot(player.x - c.x, player.y - c.y) < player.r + c.r + 4) {
        player.ammo.bullet += c.bullet;
        player.ammo.shell += c.shell;
        player.ammo.energy += c.energy;
        if (c.explosive) player.ammo.explosive += c.explosive;
        this.ammoCrates.splice(i, 1);
        return { type: 'ammo' };
      } else if (c.life <= 0) {
        this.ammoCrates.splice(i, 1);
      }
    }

    return null;
  }

  reset() {
    this.lootChests = [];
    this.medkits = [];
    this.weaponCrates = [];
    this.ammoCrates = [];
  }
}
