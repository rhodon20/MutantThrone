const ABILITIES = {
  dash: {
    name: 'DASH',
    desc: 'Avance rápido con invulnerabilidad',
    cooldown: 3,
    icon: '>>',
    execute: (game) => {
      const p = game.player;
      const dist = 120;
      const input = game.input;
      let dx = Math.cos(p.angle);
      let dy = Math.sin(p.angle);
      const { mx, my } = input.getMovement();
      if (Math.hypot(mx, my) > 0.1) {
        dx = mx; dy = my;
      }
      p.x += dx * dist;
      p.y += dy * dist;
      p.x = MathUtils.clamp(p.x, 25, game.renderer.width - 25);
      p.y = MathUtils.clamp(p.y, 25, game.renderer.height - 25);
      p.iframe = 20;
      game.cam.shake = 8;
      game.addFloatingText(p.x, p.y - 30, 'DASH', '#42b883', 25);
      for (let i = 0; i < 8; i++) {
        game.particles.push(new Particle(
          p.x - dx * i * 12, p.y - dy * i * 12,
          (Math.random() - 0.5) * 3, (Math.random() - 0.5) * 3,
          15, '#42b883', game.renderer.PS * 2, true
        ));
      }
    }
  },
  shield: {
    name: 'ESCUDO',
    desc: 'Invulnerabilidad 1.5s',
    cooldown: 8,
    icon: '[]',
    execute: (game) => {
      const p = game.player;
      p.iframe = 90;
      p.__shieldActive = 90;
      game.addFloatingText(p.x, p.y - 30, 'ESCUDO', '#b794f6', 30);
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        game.particles.push(new Particle(
          p.x + Math.cos(a) * 20, p.y + Math.sin(a) * 20,
          Math.cos(a) * 1, Math.sin(a) * 1,
          30, '#b794f6', game.renderer.PS * 2, true
        ));
      }
    }
  },
  teleport: {
    name: 'TELEPORT',
    desc: 'Teleport corto instantáneo',
    cooldown: 4,
    icon: '><',
    execute: (game) => {
      const p = game.player;
      const dist = 150;
      const input = game.input;
      let dx = Math.cos(p.angle);
      let dy = Math.sin(p.angle);
      const { mx, my } = input.getMovement();
      if (Math.hypot(mx, my) > 0.1) {
        dx = mx; dy = my;
      }
      const oldX = p.x, oldY = p.y;
      p.x += dx * dist;
      p.y += dy * dist;
      p.x = MathUtils.clamp(p.x, 25, game.renderer.width - 25);
      p.y = MathUtils.clamp(p.y, 25, game.renderer.height - 25);
      game.addFloatingText(p.x, p.y - 30, 'TELEPORT', '#f6d48b', 25);
      for (let i = 0; i < 6; i++) {
        game.particles.push(new Particle(
          oldX + (Math.random() - 0.5) * 20, oldY + (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 4, (Math.random() - 0.5) * 4,
          20, '#f6d48b', game.renderer.PS * 2, true
        ));
      }
      for (let i = 0; i < 6; i++) {
        game.particles.push(new Particle(
          p.x + (Math.random() - 0.5) * 20, p.y + (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 4, (Math.random() - 0.5) * 4,
          20, '#fff', game.renderer.PS * 2, true
        ));
      }
    }
  },
  nova: {
    name: 'NOVA',
    desc: 'Explosión en área (-15 HP)',
    cooldown: 6,
    icon: '**',
    execute: (game) => {
      const p = game.player;
      const cost = 15;
      if (p.hp <= cost + 1) {
        game.addFloatingText(p.x, p.y - 30, 'SIN VIDA', '#ff4444', 25);
        p.abilityTimer = 0;
        return;
      }
      p.hp -= cost;
      const radius = 100;
      game.enemies.forEach(e => {
        const d = Math.hypot(e.x - p.x, e.y - p.y);
        if (d < radius) {
          const dmg = 50 * (1 - d / radius);
          e.hp -= dmg;
          e.hitFlash = 10;
          const pushAngle = Math.atan2(e.y - p.y, e.x - p.x);
          e.vx += Math.cos(pushAngle) * 12;
          e.vy += Math.sin(pushAngle) * 12;
        }
      });
      game.cam.shake = 20;
      game.addFloatingText(p.x, p.y - 30, 'NOVA!', '#f3c76a', 30);
      for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        game.particles.push(new Particle(
          p.x, p.y,
          Math.cos(a) * (6 + Math.random() * 4), Math.sin(a) * (6 + Math.random() * 4),
          20, i % 2 === 0 ? '#f3c76a' : '#ff8844', game.renderer.PS * 3, true
        ));
      }
    }
  },
  roots: {
    name: 'RAÍCES',
    desc: 'Ralentiza enemigos cercanos 3s',
    cooldown: 7,
    icon: '~~',
    execute: (game) => {
      const p = game.player;
      const radius = 120;
      game.enemies.forEach(e => {
        const d = Math.hypot(e.x - p.x, e.y - p.y);
        if (d < radius) {
          e.spd *= 0.35;
          setTimeout(() => { e.spd /= 0.35; }, 3000);
        }
      });
      game.addFloatingText(p.x, p.y - 30, 'RAÍCES', '#7ddc7d', 30);
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        const r = 20 + Math.random() * 60;
        game.particles.push(new Particle(
          p.x + Math.cos(a) * r, p.y + Math.sin(a) * r,
          0, -1 - Math.random(),
          40, '#7ddc7d', game.renderer.PS * 2, true
        ));
      }
    }
  },
  magnet: {
    name: 'IMÁN',
    desc: 'Atrae munición y salud (200px)',
    cooldown: 5,
    icon: '@@',
    execute: (game) => {
      const p = game.player;
      const radius = 200;
      const pull = (items) => {
        items.forEach(item => {
          const ix = item.x || (item.x + item.w / 2);
          const iy = item.y || (item.y + item.h / 2);
          const d = Math.hypot(ix - p.x, iy - p.y);
          if (d < radius) {
            const angle = Math.atan2(p.y - iy, p.x - ix);
            const speed = 8;
            item.x = (item.x || 0) + Math.cos(angle) * speed;
            item.y = (item.y || 0) + Math.sin(angle) * speed;
          }
        });
      };
      pull(game.lootSystem.medkits);
      pull(game.lootSystem.ammoCrates);
      pull(game.lootSystem.weaponCrates);
      game.addFloatingText(p.x, p.y - 30, 'IMÁN', '#8cf5ff', 30);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        game.particles.push(new Particle(
          p.x + Math.cos(a) * radius * 0.8, p.y + Math.sin(a) * radius * 0.8,
          -Math.cos(a) * 5, -Math.sin(a) * 5,
          25, '#8cf5ff', game.renderer.PS * 2, true
        ));
      }
    }
  },
  frenzy: {
    name: 'FRENESÍ',
    desc: 'Cadencia x3 durante 3s',
    cooldown: 10,
    icon: '!!',
    execute: (game) => {
      const p = game.player;
      p.__frenzyActive = 180;
      game.addFloatingText(p.x, p.y - 30, 'FRENESÍ!', '#ff4444', 30);
      for (let i = 0; i < 10; i++) {
        game.particles.push(new Particle(
          p.x + (Math.random() - 0.5) * 30, p.y + (Math.random() - 0.5) * 30,
          (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 6,
          20, '#ff4444', game.renderer.PS * 2, true
        ));
      }
    }
  },
  smoke: {
    name: 'HUMO',
    desc: 'Invisibilidad 2s',
    cooldown: 12,
    icon: '°°',
    execute: (game) => {
      const p = game.player;
      p.__smokeActive = 120;
      game.addFloatingText(p.x, p.y - 30, 'HUMO', '#aaa', 30);
      for (let i = 0; i < 15; i++) {
        game.particles.push(new Particle(
          p.x + (Math.random() - 0.5) * 40, p.y + (Math.random() - 0.5) * 40,
          (Math.random() - 0.5) * 3, -1 - Math.random() * 2,
          35, '#888', game.renderer.PS * 3, false
        ));
      }
    }
  }
};
