const SPRITE_DEFS = {
  fish: {
    p: { '1':'#42b883','2':'#2d8b5c','3':'#1a5a3a','K':'#111','W':'#fff' },
    f: [
      [
        '...1111...',
        '..111111..',
        '.11111111.',
        '.1WK11KW1.',
        '.11111111.',
        '.11222211.',
        '.11111111.',
        '..111111..',
        '...1111...',
        '....11....',
      ],
      [
        '...1111...',
        '..111111..',
        '.11111111.',
        '.1WK11KW1.',
        '.11111111.',
        '.11222211.',
        '.11111111.',
        '..111111..',
        '..11..11..',
        '.11....11.',
      ]
    ]
  },
  crystal: {
    p: { '1':'#b794f6','2':'#8c52ff','3':'#5a2dbf','K':'#111','W':'#fff' },
    f: [
      [
        '....11....',
        '...1111...',
        '..112211..',
        '.11222211.',
        '.1WK11KW1.',
        '.11111111.',
        '.11222211.',
        '..112211..',
        '...1111...',
        '....11....',
      ],
      [
        '....11....',
        '...1111...',
        '..112211..',
        '.11222211.',
        '.1WK11KW1.',
        '.11111111.',
        '.11222211.',
        '..112211..',
        '...1111...',
        '....11....',
      ]
    ]
  },
  eyes: {
    p: { '1':'#f6d48b','2':'#d4a747','3':'#a37a2a','K':'#111','W':'#fff' },
    f: [
      [
        '...1111...',
        '.1WW11WW1.',
        '.1WK11KW1.',
        '.1WW11WW1.',
        '.11111111.',
        '.11111111.',
        '..111111..',
        '..111111..',
        '...1111...',
        '....11....',
      ],
      [
        '...1111...',
        '.1WW11WW1.',
        '.1WK11KW1.',
        '.1WW11WW1.',
        '.11111111.',
        '.11111111.',
        '..111111..',
        '..111111..',
        '..11..11..',
        '.11....11.',
      ]
    ]
  },
  melting: {
    p: { '1':'#f3c76a','2':'#c9a44a','3':'#8a7030','K':'#111','W':'#fff' },
    f: [
      [
        '...1111...',
        '..111111..',
        '.11111111.',
        '.1WK11KW1.',
        '.11111111.',
        '.11222211.',
        '..111111..',
        '..111111..',
        '...1111...',
        '..1..11...',
      ],
      [
        '...1111...',
        '..111111..',
        '.11111111.',
        '.1WK11KW1.',
        '.11111111.',
        '.11222211.',
        '..111111..',
        '..111111..',
        '...1111...',
        '.1...11...',
      ]
    ]
  },
  plant: {
    p: { '1':'#7ddc7d','2':'#3a8a3a','3':'#1a5a1a','K':'#111','W':'#fff' },
    f: [
      [
        '..2.11.2..',
        '.2.1111.2.',
        '..111111..',
        '.11111111.',
        '.1WK11KW1.',
        '.11111111.',
        '.11222211.',
        '..111111..',
        '...1111...',
        '....11....',
      ],
      [
        '.2..11..2.',
        '..211112..',
        '..111111..',
        '.11111111.',
        '.1WK11KW1.',
        '.11111111.',
        '.11222211.',
        '..111111..',
        '...1111...',
        '....11....',
      ]
    ]
  },
  maggot: {
    p: { '1':'#f6d48b','2':'#c9a44a','3':'#8a7030','K':'#111' },
    f: [
      [
        '..1111..',
        '.111111.',
        '.1K11K1.',
        '.111111.',
        '.122221.',
        '..1111..',
      ],
      [
        '..1111..',
        '.111111.',
        '.1K11K1.',
        '.111111.',
        '.122221.',
        '..1111..',
      ]
    ]
  },
  scorpion: {
    p: { '1':'#42b883','2':'#2d8b5c','3':'#1a5a3a','K':'#111','R':'#ff4444' },
    f: [
      [
        '1...11...1',
        '.1.1111.1.',
        '..111111..',
        '..1K11K1..',
        '..111111..',
        '.11222211.',
        '..111111..',
        '...1111...',
        '....11....',
        '....RR....',
      ],
      [
        '1...11...1',
        '.1.1111.1.',
        '..111111..',
        '..1K11K1..',
        '..111111..',
        '.11222211.',
        '..111111..',
        '...1111...',
        '....11....',
        '....RR....',
      ]
    ]
  },
  bandit: {
    p: { '1':'#b794f6','2':'#8c52ff','3':'#5a2dbf','K':'#111','G':'#888' },
    f: [
      [
        '..333333..',
        '..333333..',
        '.11111111.',
        '.1K1111K1.',
        '.11111111.',
        '.11222211.',
        '.11111111.',
        '.11111111.',
        '..11..11..',
        '..11..11..',
      ],
      [
        '..333333..',
        '..333333..',
        '.11111111.',
        '.1K1111K1.',
        '.11111111.',
        '.11222211.',
        '.11111111.',
        '.11111111.',
        '.11....11.',
        '11......11',
      ]
    ]
  },
  eyebot: {
    p: { '1':'#d6b4ff','2':'#8866aa','3':'#553377','K':'#111','R':'#ff4444' },
    f: [
      [
        '...2222...',
        '..211112..',
        '.21111112.',
        '.21RRRR12.',
        '.21RRRR12.',
        '.21111112.',
        '..211112..',
        '...2222...',
        '..2....2..',
        '.2......2.',
      ],
      [
        '...2222...',
        '..211112..',
        '.21111112.',
        '.21RRRR12.',
        '.21RRRR12.',
        '.21111112.',
        '..211112..',
        '...2222...',
        '.2......2.',
        '..2....2..',
      ]
    ]
  },
  spike: {
    p: { '1':'#ff8b5e','2':'#cc6644','3':'#993322','K':'#111' },
    f: [
      [
        '....11....',
        '.1..11..1.',
        '..1.11.1..',
        '...1111...',
        '..11KK11..',
        '...1111...',
        '..1.11.1..',
        '.1..11..1.',
        '....11....',
        '..........',
      ],
      [
        '....11....',
        '..1.11.1..',
        '.1..11..1.',
        '...1111...',
        '..11KK11..',
        '...1111...',
        '.1..11..1.',
        '..1.11.1..',
        '....11....',
        '..........',
      ]
    ]
  },
  charger: {
    p: { '1':'#f9b24c','2':'#cc8833','3':'#885522','K':'#111','W':'#fff' },
    f: [
      [
        '...1111...',
        '..111111..',
        '.11111111.',
        '.1K1111K1.',
        '2211111122',
        '2211111122',
        '.11222211.',
        '..111111..',
        '...1111...',
        '..11..11..',
      ],
      [
        '...1111...',
        '..111111..',
        '.11111111.',
        '.1K1111K1.',
        '2211111122',
        '2211111122',
        '.11222211.',
        '..111111..',
        '..11..11..',
        '.11....11.',
      ]
    ]
  },
  tank: {
    p: { '1':'#c7c7c7','2':'#888888','3':'#555555','K':'#111','R':'#ff4444','G':'#666' },
    f: [
      [
        '.22222222.',
        '.21111112.',
        'G21111112G',
        'G21K11K12G',
        'G21111112G',
        '.21111112.',
        '.21222212.',
        '.21111112.',
        '.22222222.',
        '..22..22..',
      ],
      [
        '.22222222.',
        '.21111112.',
        'G21111112G',
        'G21K11K12G',
        'G21111112G',
        '.21111112.',
        '.21222212.',
        '.21111112.',
        '.22222222.',
        '..22..22..',
      ]
    ]
  },
  elite: {
    p: { '1':'#ff6b6b','2':'#cc4444','3':'#882222','K':'#111','W':'#fff' },
    f: [
      [
        '...2..2...',
        '..211112..',
        '.21111112.',
        '.21WK1KW1.',
        '.21111112.',
        '.21111112.',
        '..211112..',
        '...2..2...',
        '..........',
        '..........',
      ],
      [
        '..2....2..',
        '...21112..',
        '.21111112.',
        '.21WK1KW1.',
        '.21111112.',
        '.21111112.',
        '..211112..',
        '..2....2..',
        '..........',
        '..........',
      ]
    ]
  }
};

class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.PS = 3;
    this.width = 0;
    this.height = 0;
    this.time = 0;
    this.bgElements = [];
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width;
    this.canvas.height = this.height;
    this.ctx.imageSmoothingEnabled = false;
    this.generateBgElements();
  }

  generateBgElements() {
    this.bgElements = [];
    const count = Math.floor((this.width * this.height) / 12000);
    for (let i = 0; i < count; i++) {
      this.bgElements.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        type: MathUtils.randomInt(0, 4),
        size: 0.6 + Math.random() * 1.2,
        rotation: Math.random() * Math.PI * 2,
        alpha: 0.08 + Math.random() * 0.15
      });
    }
  }

  drawSpriteMatrix(matrix, palette, cx, cy, scale = 1, flash = false) {
    const ps = this.PS * scale;
    const rows = matrix.length;
    const cols = matrix[0].length;
    const startX = Math.round(cx - (cols * ps) / 2);
    const startY = Math.round(cy - (rows * ps) / 2);

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const ch = matrix[r][c];
        if (ch !== '.') {
          this.ctx.fillStyle = flash ? '#fff' : (palette[ch] || '#ff00ff');
          this.ctx.fillRect(startX + c * ps, startY + r * ps, ps, ps);
        }
      }
    }
  }

  getSpriteFrame(spriteKey) {
    const def = SPRITE_DEFS[spriteKey];
    if (!def) return null;
    const frameIdx = Math.floor(this.time / 20) % def.f.length;
    return { matrix: def.f[frameIdx], palette: def.p };
  }

  clear(biome) {
    const g = this.ctx.createRadialGradient(
      this.width / 2, this.height / 2, 0,
      this.width / 2, this.height / 2, Math.max(this.width, this.height) / 2
    );
    g.addColorStop(0, this.lightenColor(biome.bg, 20));
    g.addColorStop(0.5, biome.bg);
    g.addColorStop(1, '#020101');
    this.ctx.fillStyle = g;
    this.ctx.fillRect(0, 0, this.width, this.height);
  }

  lightenColor(hex, amount) {
    const n = parseInt(hex.slice(1), 16);
    const r = Math.min(255, ((n >> 16) & 255) + amount);
    const g = Math.min(255, ((n >> 8) & 255) + amount);
    const b = Math.min(255, (n & 255) + amount);
    return `rgb(${r},${g},${b})`;
  }

  drawGrid(biome) {
    this.ctx.strokeStyle = biome.grid;
    this.ctx.lineWidth = 1;
    const tile = 48;
    const off = (this.time * 0.008) % tile;
    for (let x = -tile + off; x < this.width; x += tile) {
      this.ctx.beginPath();
      this.ctx.moveTo(x, 0);
      this.ctx.lineTo(x, this.height);
      this.ctx.stroke();
    }
    for (let y = -tile + off; y < this.height; y += tile) {
      this.ctx.beginPath();
      this.ctx.moveTo(0, y);
      this.ctx.lineTo(this.width, y);
      this.ctx.stroke();
    }
  }

  drawBgElements(biome) {
    const ps = this.PS;
    this.bgElements.forEach(el => {
      this.ctx.save();
      this.ctx.translate(Math.round(el.x), Math.round(el.y));
      this.ctx.rotate(el.rotation);
      this.ctx.scale(el.size, el.size);
      this.ctx.globalAlpha = el.alpha;

      const c1 = biome.bgElementColors?.c1 || '#3a2a1a';
      const c2 = biome.bgElementColors?.c2 || '#2a1a0a';

      if (el.type === 0) {
        this.ctx.fillStyle = c1;
        this.ctx.fillRect(-2*ps, -ps, 4*ps, 2*ps);
        this.ctx.fillRect(-ps, -2*ps, 2*ps, ps);
        this.ctx.fillStyle = c2;
        this.ctx.fillRect(-ps, 0, ps, ps);
      } else if (el.type === 1) {
        this.ctx.fillStyle = c1;
        this.ctx.fillRect(-ps, -2*ps, 2*ps, ps);
        this.ctx.fillRect(-2*ps, -ps, 4*ps, 2*ps);
        this.ctx.fillRect(-ps, ps, 2*ps, ps);
      } else if (el.type === 2) {
        this.ctx.fillStyle = c2;
        this.ctx.fillRect(-3*ps, 0, ps, ps);
        this.ctx.fillRect(-2*ps, -ps, ps, ps);
        this.ctx.fillRect(-ps, 0, ps, ps);
        this.ctx.fillRect(0, -ps, ps, ps);
        this.ctx.fillRect(ps, 0, ps, ps);
        this.ctx.fillRect(2*ps, -ps, ps, ps);
      } else if (el.type === 3) {
        this.ctx.fillStyle = c1;
        this.ctx.fillRect(-ps, -ps, 2*ps, 2*ps);
        this.ctx.fillRect(-2*ps, 0, ps, ps);
        this.ctx.fillRect(ps, -ps, ps, ps);
      } else {
        this.ctx.fillStyle = c2;
        this.ctx.fillRect(0, -2*ps, ps, 4*ps);
        this.ctx.fillRect(-ps, -ps, 3*ps, ps);
      }

      this.ctx.restore();
    });
    this.ctx.globalAlpha = 1;
  }

  applyCamera(cam) {
    this.ctx.save();
    const sx = (Math.random() - 0.5) * cam.shake;
    const sy = (Math.random() - 0.5) * cam.shake;
    this.ctx.translate(Math.round(sx - cam.offX / 2), Math.round(sy - cam.offY / 2));
  }

  restoreCamera() {
    this.ctx.restore();
  }

  drawProps(props) {
    const ps = this.PS;
    props.forEach(p => {
      this.ctx.fillStyle = 'rgba(0,0,0,0.4)';
      this.ctx.beginPath();
      this.ctx.ellipse(p.x + p.w / 2, p.y + p.h + 3, p.w / 2, 4, 0, 0, Math.PI * 2);
      this.ctx.fill();

      if (p.type === 'wall') {
        this.ctx.fillStyle = '#3a2819';
        this.ctx.fillRect(p.x, p.y, p.w, p.h);
        this.ctx.fillStyle = '#4a3829';
        this.ctx.fillRect(p.x + ps, p.y + ps, p.w - ps * 2, p.h - ps * 2);

        this.ctx.fillStyle = '#2a1809';
        for (let i = 0; i < p.w; i += ps * 4) {
          this.ctx.fillRect(p.x + i, p.y, ps, p.h);
        }
        for (let i = 0; i < p.h; i += ps * 3) {
          this.ctx.fillRect(p.x, p.y + i, p.w, ps);
        }

        this.ctx.fillStyle = '#5a4839';
        this.ctx.fillRect(p.x + ps * 2, p.y + ps * 2, ps * 2, ps);
        this.ctx.fillRect(p.x + p.w - ps * 4, p.y + p.h - ps * 3, ps * 2, ps);
      } else {
        const cx = p.x + p.w / 2;
        const cy = p.y + p.h / 2;
        this.ctx.fillStyle = '#1a3a0a';
        this.ctx.beginPath();
        this.ctx.arc(cx, cy, Math.min(p.w, p.h) / 2, 0, Math.PI * 2);
        this.ctx.fill();

        this.ctx.fillStyle = '#2a5a1a';
        for (let i = 0; i < 5; i++) {
          const a = (i / 5) * Math.PI * 2 + this.time * 0.001;
          const r = Math.min(p.w, p.h) / 3;
          this.ctx.beginPath();
          this.ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, ps * 2, 0, Math.PI * 2);
          this.ctx.fill();
        }

        this.ctx.fillStyle = '#0a2a00';
        this.ctx.fillRect(cx - ps, cy - ps, ps * 2, ps * 2);
      }
    });
  }

  drawLootChests(chests) {
    const ps = this.PS;
    chests.forEach(c => {
      const cx = c.x + c.w / 2;
      const cy = c.y + c.h / 2;
      const pulse = Math.sin(this.time * 0.004) * ps;

      this.ctx.fillStyle = 'rgba(0,0,0,0.5)';
      this.ctx.beginPath();
      this.ctx.ellipse(cx, cy + c.h / 2 + 2, c.w / 2, 3, 0, 0, Math.PI * 2);
      this.ctx.fill();

      if (c.type === 'rare') {
        this.ctx.shadowBlur = 12 + pulse;
        this.ctx.shadowColor = '#8cf5ff';
      } else {
        this.ctx.shadowBlur = 8 + pulse;
        this.ctx.shadowColor = '#42b883';
      }

      this.ctx.fillStyle = c.type === 'rare' ? '#2a1c5c' : '#1e4928';
      this.ctx.fillRect(c.x, c.y, c.w, c.h);
      this.ctx.shadowBlur = 0;

      this.ctx.fillStyle = c.type === 'rare' ? '#4a3c8c' : '#2e6938';
      this.ctx.fillRect(c.x + ps, c.y + ps, c.w - ps * 2, c.h - ps * 2);

      this.ctx.fillStyle = c.type === 'rare' ? '#3a2c6c' : '#1e5928';
      this.ctx.fillRect(c.x, c.y, c.w, ps * 2);

      this.ctx.fillStyle = '#e3b758';
      this.ctx.fillRect(cx - ps, cy - ps / 2, ps * 2, ps);
      this.ctx.fillStyle = '#f6d48b';
      this.ctx.fillRect(cx - ps / 2, cy - ps / 2, ps, ps / 2);

      if (c.type === 'rare') {
        this.ctx.globalAlpha = 0.3 + Math.sin(this.time * 0.006) * 0.2;
        this.ctx.fillStyle = '#8cf5ff';
        this.ctx.fillRect(c.x + ps * 2, c.y + ps * 2, c.w - ps * 4, c.h - ps * 4);
        this.ctx.globalAlpha = 1;
      }
    });
  }

  drawMedkits(medkits) {
    const ps = this.PS;
    medkits.forEach(m => {
      const pulse = Math.sin(this.time * 0.005) * ps;
      this.ctx.save();
      this.ctx.translate(Math.round(m.x), Math.round(m.y));

      this.ctx.shadowBlur = 10 + pulse;
      this.ctx.shadowColor = '#42b883';

      this.ctx.fillStyle = '#fff';
      this.ctx.fillRect(-ps * 3, -ps, ps * 6, ps * 2);
      this.ctx.fillRect(-ps, -ps * 3, ps * 2, ps * 6);

      this.ctx.shadowBlur = 0;
      this.ctx.fillStyle = '#ff4444';
      this.ctx.fillRect(-ps * 2, 0, ps * 4, ps);
      this.ctx.fillRect(0, -ps * 2, ps, ps * 4);

      this.ctx.restore();
    });
  }

  drawWeaponCrates(crates) {
    const ps = this.PS;
    crates.forEach(c => {
      const pulse = Math.sin(this.time * 0.004) * ps;
      this.ctx.save();
      this.ctx.translate(Math.round(c.x), Math.round(c.y));

      this.ctx.shadowBlur = 12 + pulse;
      this.ctx.shadowColor = '#8cf5ff';

      this.ctx.fillStyle = '#1a1540';
      this.ctx.fillRect(-ps * 5, -ps * 5, ps * 10, ps * 10);
      this.ctx.shadowBlur = 0;

      this.ctx.fillStyle = '#2f2a58';
      this.ctx.fillRect(-ps * 4, -ps * 4, ps * 8, ps * 8);

      this.ctx.fillStyle = '#8cf5ff';
      this.ctx.fillRect(-ps * 3, -ps * 3, ps * 6, ps * 6);

      this.ctx.fillStyle = '#000';
      this.ctx.fillRect(-ps, -ps * 3, ps * 2, ps * 6);
      this.ctx.fillRect(-ps * 3, -ps, ps * 6, ps * 2);

      this.ctx.restore();
    });
  }

  drawAmmoCrates(crates) {
    const ps = this.PS;
    crates.forEach(c => {
      this.ctx.save();
      this.ctx.translate(Math.round(c.x), Math.round(c.y));

      this.ctx.shadowBlur = 8;
      this.ctx.shadowColor = '#42b883';

      this.ctx.fillStyle = '#12311f';
      this.ctx.fillRect(-ps * 4, -ps * 4, ps * 8, ps * 8);
      this.ctx.shadowBlur = 0;

      this.ctx.fillStyle = '#22512f';
      this.ctx.fillRect(-ps * 3, -ps * 3, ps * 6, ps * 6);

      this.ctx.fillStyle = '#ffe6a3';
      this.ctx.fillRect(-ps * 2, -ps * 2, ps * 4, ps * 4);

      this.ctx.fillStyle = '#2a160a';
      this.ctx.fillRect(-ps, -ps, ps * 2, ps * 2);

      this.ctx.restore();
    });
  }

  drawPortal(portal) {
    if (!portal) return;
    const ps = this.PS;
    const pulse = Math.sin(portal.pulse) * ps * 2;
    const r = Math.max(ps, portal.r);

    this.ctx.save();

    for (let i = 3; i >= 0; i--) {
      this.ctx.globalAlpha = 0.15 + i * 0.05;
      this.ctx.fillStyle = '#b794f6';
      this.ctx.beginPath();
      this.ctx.arc(portal.x, portal.y, r + pulse + i * ps * 2, 0, Math.PI * 2);
      this.ctx.fill();
    }
    this.ctx.globalAlpha = 1;

    this.ctx.fillStyle = '#e0c8ff';
    this.ctx.beginPath();
    this.ctx.arc(portal.x, portal.y, r * 0.6, 0, Math.PI * 2);
    this.ctx.fill();

    this.ctx.fillStyle = '#fff';
    this.ctx.beginPath();
    this.ctx.arc(portal.x, portal.y, r * 0.3, 0, Math.PI * 2);
    this.ctx.fill();

    for (let i = 0; i < 8; i++) {
      const a = this.time * 0.002 + (i / 8) * Math.PI * 2;
      const orbitR = r * 0.8 + Math.sin(this.time * 0.003 + i) * ps * 2;
      const px = portal.x + Math.cos(a) * orbitR;
      const py = portal.y + Math.sin(a) * orbitR;
      this.ctx.fillStyle = i % 2 === 0 ? '#fff' : '#b794f6';
      this.ctx.fillRect(Math.round(px - ps / 2), Math.round(py - ps / 2), ps, ps);
    }

    this.ctx.restore();
  }

  drawEnemies(enemies) {
    enemies.forEach(e => {
      this.ctx.save();
      this.ctx.translate(Math.round(e.x), Math.round(e.y));

      this.ctx.fillStyle = 'rgba(0,0,0,0.45)';
      this.ctx.beginPath();
      this.ctx.ellipse(0, e.r / 2 + 4, e.r * 0.8, e.r / 3, 0, 0, Math.PI * 2);
      this.ctx.fill();

      if (e.isBoss) {
        this.drawBoss(e);
      } else {
        const sprite = this.getSpriteFrame(e.type);
        if (sprite) {
          const scale = (e.r * 2) / (sprite.matrix[0].length * this.PS);
          this.ctx.save();
          this.ctx.rotate(e.angle);
          this.drawSpriteMatrix(sprite.matrix, sprite.palette, 0, 0, scale, e.hitFlash > 0);
          this.ctx.restore();
        }
      }

      if (e.hp < e.maxHp) {
        const barW = e.isBoss ? e.r * 2.5 : e.r * 1.8;
        const barX = -barW / 2;
        const barY = -e.r - 14;
        this.ctx.fillStyle = '#111';
        this.ctx.fillRect(barX - 1, barY - 1, barW + 2, 7);
        this.ctx.fillStyle = '#333';
        this.ctx.fillRect(barX, barY, barW, 5);
        this.ctx.fillStyle = e.isBoss ? '#ff8844' : '#ff4444';
        this.ctx.fillRect(barX, barY, barW * (e.hp / e.maxHp), 5);
        this.ctx.fillStyle = e.isBoss ? '#ffaa66' : '#ff8888';
        this.ctx.fillRect(barX, barY, barW * (e.hp / e.maxHp), 2);
      }

      this.ctx.restore();
    });
  }

  drawBoss(e) {
    const ps = this.PS;
    const sec = e.secondaryColor || '#ff9f68';
    const det = e.detailColor || '#ffe6a3';
    const pulse = Math.sin(this.time * 0.003) * ps;
    const flash = e.hitFlash > 0;

    this.ctx.shadowBlur = 15 + pulse;
    this.ctx.shadowColor = e.primaryColor;

    const r = e.r;

    if (flash) {
      this.ctx.fillStyle = '#fff';
    } else {
      this.ctx.fillStyle = e.primaryColor;
    }

    if (e.form === 'brute' || e.form === 'behemoth') {
      this.ctx.fillRect(-r, -r, r * 2, r * 2);
      if (!flash) {
        this.ctx.fillStyle = sec;
        this.ctx.fillRect(-r + ps * 2, -r + ps * 2, r * 2 - ps * 4, ps * 2);
        this.ctx.fillRect(-r + ps * 2, r - ps * 4, r * 2 - ps * 4, ps * 2);
        this.ctx.fillStyle = det;
        this.ctx.fillRect(-r * 0.5, -r * 0.15, r, r * 0.3);
      }
    } else if (e.form === 'triad') {
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 + this.time * 0.001;
        const ox = Math.cos(a) * (r * 0.4);
        const oy = Math.sin(a) * (r * 0.4);
        this.ctx.fillStyle = flash ? '#fff' : (i === 0 ? e.primaryColor : sec);
        this.ctx.beginPath();
        this.ctx.arc(ox, oy, r * 0.5, 0, Math.PI * 2);
        this.ctx.fill();
      }
      if (!flash) {
        this.ctx.fillStyle = det;
        this.ctx.beginPath();
        this.ctx.arc(0, 0, r * 0.25, 0, Math.PI * 2);
        this.ctx.fill();
      }
    } else if (e.form === 'shell') {
      this.ctx.beginPath();
      this.ctx.arc(0, 0, r, 0, Math.PI * 2);
      this.ctx.fill();
      if (!flash) {
        this.ctx.strokeStyle = sec;
        this.ctx.lineWidth = ps * 2;
        this.ctx.beginPath();
        this.ctx.arc(0, 0, r * 0.65, 0, Math.PI * 2);
        this.ctx.stroke();
        this.ctx.strokeStyle = det;
        this.ctx.lineWidth = ps;
        this.ctx.beginPath();
        this.ctx.arc(0, 0, r * 0.35, 0, Math.PI * 2);
        this.ctx.stroke();
      }
    } else if (e.form === 'core') {
      this.ctx.beginPath();
      this.ctx.arc(0, 0, r, 0, Math.PI * 2);
      this.ctx.fill();
      if (!flash) {
        this.ctx.fillStyle = sec;
        this.ctx.beginPath();
        this.ctx.arc(0, 0, r * 0.55, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.fillStyle = det;
        this.ctx.shadowBlur = 12;
        this.ctx.shadowColor = det;
        this.ctx.beginPath();
        this.ctx.arc(0, 0, r * 0.25, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.shadowBlur = 0;
      }
    } else {
      this.ctx.beginPath();
      this.ctx.arc(0, 0, r, 0, Math.PI * 2);
      this.ctx.fill();
      if (!flash) {
        this.ctx.fillStyle = sec;
        this.ctx.fillRect(-r * 0.5, -r * 0.2, r, r * 0.4);
      }
    }

    this.ctx.shadowBlur = 0;

    if (!flash) {
      this.ctx.fillStyle = '#000';
      this.ctx.fillRect(-r * 0.3, -r * 0.25, r * 0.2, r * 0.3);
      this.ctx.fillRect(r * 0.1, -r * 0.25, r * 0.2, r * 0.3);

      this.ctx.fillStyle = '#ff4444';
      this.ctx.shadowBlur = 8;
      this.ctx.shadowColor = '#ff4444';
      this.ctx.fillRect(-r * 0.25, -r * 0.15, r * 0.12, r * 0.15);
      this.ctx.fillRect(r * 0.15, -r * 0.15, r * 0.12, r * 0.15);
      this.ctx.shadowBlur = 0;
    }

    for (let i = 0; i < 6; i++) {
      const a = this.time * 0.002 + (i / 6) * Math.PI * 2;
      const orbitR = r + ps * 4 + Math.sin(this.time * 0.003 + i) * ps * 2;
      const px = Math.cos(a) * orbitR;
      const py = Math.sin(a) * orbitR;
      this.ctx.fillStyle = flash ? '#fff' : det;
      this.ctx.globalAlpha = 0.5 + Math.sin(this.time * 0.004 + i) * 0.3;
      this.ctx.fillRect(Math.round(px - ps / 2), Math.round(py - ps / 2), ps, ps);
    }
    this.ctx.globalAlpha = 1;
  }

  drawPlayer(player, weapon, charData) {
    if (player.hp <= 0) return;
    this.ctx.save();
    this.ctx.translate(Math.round(player.x), Math.round(player.y));

    const hasAmmo = player.ammo[weapon.type] >= weapon.cost;
    const flash = player.iframe > 0 && Math.floor(this.time / 5) % 2 === 0;

    if (player.reload > 0) {
      const reloadTime = 60 * weapon.rate * (player.__reloadMul || 1);
      const progress = 1 - (player.reload / reloadTime);
      this.ctx.strokeStyle = '#ff9900';
      this.ctx.lineWidth = this.PS;
      this.ctx.beginPath();
      this.ctx.arc(0, 0, player.r + this.PS * 3, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * progress);
      this.ctx.stroke();
    }

    this.ctx.save();
    this.ctx.rotate(player.angle);

    const ps = this.PS;
    this.ctx.fillStyle = hasAmmo ? '#555' : '#aa3333';
    this.ctx.fillRect(ps * 3, -ps, ps * 7, ps * 2);
    this.ctx.fillStyle = '#333';
    this.ctx.fillRect(ps * 3, -ps * 2, ps * 2, ps * 4);

    if (weapon.type === 'energy') {
      this.ctx.fillStyle = '#8cf5ff';
      this.ctx.shadowBlur = 6;
      this.ctx.shadowColor = '#8cf5ff';
      this.ctx.fillRect(ps * 9, -ps, ps * 2, ps * 2);
      this.ctx.shadowBlur = 0;
    } else if (weapon.type === 'shell') {
      this.ctx.fillStyle = '#666';
      this.ctx.fillRect(ps * 7, -ps * 2, ps * 3, ps * 4);
    } else if (weapon.type === 'explosive') {
      this.ctx.fillStyle = '#ff8844';
      this.ctx.beginPath();
      this.ctx.arc(ps * 10, 0, ps * 2, 0, Math.PI * 2);
      this.ctx.fill();
    }

    this.ctx.restore();

    const sprite = this.getSpriteFrame(player.char);
    if (sprite) {
      const scale = (player.r * 2) / (sprite.matrix[0].length * this.PS);
      this.drawSpriteMatrix(sprite.matrix, sprite.palette, 0, 0, scale, flash);
    }

    this.ctx.restore();
  }

  drawBullets(bullets) {
    const ps = this.PS;
    bullets.forEach(b => {
      this.ctx.save();

      const trailLen = ps * 3;
      const trailX = b.x - Math.cos(b.a) * trailLen;
      const trailY = b.y - Math.sin(b.a) * trailLen;
      this.ctx.strokeStyle = b.color;
      this.ctx.lineWidth = (b.size || ps) * 0.5;
      this.ctx.globalAlpha = 0.35;
      this.ctx.beginPath();
      this.ctx.moveTo(Math.round(trailX), Math.round(trailY));
      this.ctx.lineTo(Math.round(b.x), Math.round(b.y));
      this.ctx.stroke();
      this.ctx.globalAlpha = 1;

      const isCrit = b.crit;
      const glowSize = isCrit ? 25 : (b.isEnemy ? 15 : 18);
      this.ctx.shadowBlur = glowSize;
      this.ctx.shadowColor = b.color;
      this.ctx.fillStyle = b.color;

      const size = b.size || ps * 2;

      if (isCrit) {
        this.ctx.shadowBlur = 30;
        this.ctx.shadowColor = '#ff7cf6';
        this.ctx.fillStyle = '#ff7cf6';
        this.ctx.beginPath();
        this.ctx.arc(Math.round(b.x), Math.round(b.y), size * 1.2, 0, Math.PI * 2);
        this.ctx.fill();
        
        this.ctx.fillStyle = '#fff';
        this.ctx.globalAlpha = 0.8;
        this.ctx.beginPath();
        this.ctx.arc(Math.round(b.x), Math.round(b.y), size * 0.6, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.globalAlpha = 1;
        
        this.ctx.strokeStyle = '#ff7cf6';
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.arc(Math.round(b.x), Math.round(b.y), size * 1.5, 0, Math.PI * 2);
        this.ctx.stroke();
      } else if (b.color === '#8cf5ff') {
        this.ctx.fillRect(Math.round(b.x - size / 2), Math.round(b.y - size / 2), size, size);
        this.ctx.fillStyle = '#fff';
        this.ctx.fillRect(Math.round(b.x - size / 4), Math.round(b.y - size / 4), size / 2, size / 2);
      } else if (b.color === '#ff8844') {
        this.ctx.beginPath();
        this.ctx.arc(Math.round(b.x), Math.round(b.y), size, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.fillStyle = '#ffcc66';
        this.ctx.beginPath();
        this.ctx.arc(Math.round(b.x), Math.round(b.y), size * 0.4, 0, Math.PI * 2);
        this.ctx.fill();
      } else {
        this.ctx.beginPath();
        this.ctx.arc(Math.round(b.x), Math.round(b.y), size, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.fillStyle = '#fff';
        this.ctx.globalAlpha = 0.5;
        this.ctx.beginPath();
        this.ctx.arc(Math.round(b.x - size * 0.2), Math.round(b.y - size * 0.2), size * 0.3, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.globalAlpha = 1;
      }

      this.ctx.restore();
    });
  }

  drawParticles(particles) {
    const ps = this.PS;
    particles.forEach(p => {
      this.ctx.save();
      this.ctx.globalAlpha = p.life / p.maxLife;
      this.ctx.fillStyle = p.color;

      if (p.glow) {
        this.ctx.shadowBlur = 6;
        this.ctx.shadowColor = p.color;
      }

      const size = Math.max(ps, Math.round(p.size * (p.life / p.maxLife)));
      this.ctx.fillRect(
        Math.round(p.x - size / 2),
        Math.round(p.y - size / 2),
        size, size
      );
      this.ctx.restore();
    });
    this.ctx.globalAlpha = 1;
  }

  drawTexts(texts) {
    this.ctx.font = 'bold 22px "VT323"';
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';

    texts.forEach(t => {
      this.ctx.globalAlpha = Math.min(1, t.life / 15);
      this.ctx.strokeStyle = '#000';
      this.ctx.lineWidth = 4;
      this.ctx.strokeText(t.text, Math.round(t.x), Math.round(t.y));
      this.ctx.fillStyle = t.color;
      this.ctx.fillText(t.text, Math.round(t.x), Math.round(t.y));
    });
    this.ctx.globalAlpha = 1;
  }

  drawAimLine(player, angle, hasAmmo) {
    const aimLength = 100;
    const aimX = player.x + Math.cos(angle) * aimLength;
    const aimY = player.y + Math.sin(angle) * aimLength;
    const ps = this.PS;

    this.ctx.save();
    this.ctx.strokeStyle = hasAmmo ? '#f6d48b' : '#ff4444';
    this.ctx.lineWidth = ps;
    this.ctx.setLineDash([ps * 3, ps * 3]);
    this.ctx.lineDashOffset = -this.time * 0.3;
    this.ctx.beginPath();
    this.ctx.moveTo(Math.round(player.x), Math.round(player.y));
    this.ctx.lineTo(Math.round(aimX), Math.round(aimY));
    this.ctx.stroke();
    this.ctx.setLineDash([]);

    this.ctx.lineWidth = ps;
    this.ctx.beginPath();
    this.ctx.moveTo(Math.round(aimX - ps * 3), Math.round(aimY));
    this.ctx.lineTo(Math.round(aimX + ps * 3), Math.round(aimY));
    this.ctx.moveTo(Math.round(aimX), Math.round(aimY - ps * 3));
    this.ctx.lineTo(Math.round(aimX), Math.round(aimY + ps * 3));
    this.ctx.stroke();

    this.ctx.restore();
  }

  drawVignette() {
    const v = this.ctx.createRadialGradient(
      this.width / 2, this.height / 2, this.width * 0.35,
      this.width / 2, this.height / 2, this.width * 0.7
    );
    v.addColorStop(0, 'rgba(0,0,0,0)');
    v.addColorStop(1, 'rgba(0,0,0,0.65)');
    this.ctx.fillStyle = v;
    this.ctx.fillRect(0, 0, this.width, this.height);
  }

  update() {
    this.time++;
  }
}
