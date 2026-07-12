class Game {
  constructor() {
    this.canvas = document.getElementById('gameCanvas');
    this.renderer = new Renderer(this.canvas);
    this.input = new InputManager(this.canvas);
    this.audio = new AudioManager();
    this.save = new SaveManager();
    this.waveSystem = new WaveSystem(this.isMobile);
    this.lootSystem = new LootSystem();
    this.mutationSystem = new MutationSystem();
    this.difficultyDirector = new DifficultyDirector();
    this.levelGenerator = new LevelGenerator(this.renderer.width, this.renderer.height);

    // Detección de móvil para ajustes de jugabilidad
    this.isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || 
                    ('ontouchstart' in window) || 
                    (window.innerWidth < 768);

    this.STATE = { MENU: 'menu', PLAY: 'play', PAUSE: 'pause', GAMEOVER: 'gameover', WEAPON_CHOICE: 'weapon_choice' };
    this.gameState = this.STATE.MENU;

    this.player = null;
    this.bullets = [];
    this.enemies = [];
    this.particles = [];
    this.texts = [];
    this.props = [];
    this.cam = { x: 0, y: 0, shake: 0, offX: 0, offY: 0 };
    this.levelingUp = false;
    this.victoryCounted = false;
    this.pendingWeapon = null;

    this.ui = {
      hpBar: document.getElementById('hpBar'),
      hpText: document.getElementById('hpText'),
      xpBar: document.getElementById('xpBar'),
      lvlText: document.getElementById('lvlText'),
      ammoText: document.getElementById('ammoText'),
      areaText: document.getElementById('areaText'),
      enemiesText: document.getElementById('enemiesText'),
      weapon: document.getElementById('weaponDisplay'),
      weapon2: document.getElementById('weaponDisplay2'),
      overlay: document.getElementById('overlay'),
      content: document.getElementById('overlay-content'),
      pauseBtn: document.getElementById('pause-btn'),
      muteBtn: document.getElementById('mute-btn'),
      statsBtn: document.getElementById('stats-btn'),
      statsOverlay: document.getElementById('statsOverlay'),
      statsContent: document.getElementById('statsContent'),
      reloadIndicator: document.getElementById('reloadIndicator'),
      reloadFill: document.getElementById('reloadFill'),
      enemiesCount: document.getElementById('enemiesCount'),
      waveTimer: document.getElementById('waveTimer'),
      objectiveText: document.getElementById('objectiveText'),
      bossHud: document.getElementById('bossHud'),
      bossName: document.getElementById('bossName'),
      bossBarFill: document.getElementById('bossBarFill'),
      abilityIcon: document.getElementById('abilityIcon'),
      abilityCooldown: document.getElementById('abilityCooldown')
    };

    this.lastTime = 0;
    this.accumulator = 0;
    this.step = 1 / 60;
  }

  init() {
    this.save.loadProgress();
    this.save.loadSettings();
    this.setupUI();
    this.showCharSelect();
    requestAnimationFrame((t) => this.gameLoop(t));
  }

  setupUI() {
    document.addEventListener('pointerdown', () => { try { this.audio.init(); } catch (e) {} }, { once: true, passive: true });

    this.ui.muteBtn.onclick = (e) => {
      e.stopPropagation();
      e.preventDefault();
      const muted = this.audio.toggleMute();
      this.ui.muteBtn.innerText = muted ? '🔇' : '🔊';
    };

    this.ui.pauseBtn.onclick = (e) => {
      e.stopPropagation();
      e.preventDefault();
      if (this.gameState === this.STATE.PLAY) this.pause();
    };

    this.ui.statsBtn.onclick = (e) => {
      e.stopPropagation();
      e.preventDefault();
      if (this.player && this.gameState === this.STATE.PLAY) {
        this.showStats();
      }
    };

    window.retryGame = () => {
      this.input.reset();
      this.gameState = this.STATE.MENU;
      this.ui.overlay.style.display = 'flex';
      this.showCharSelect();
    };

    window.resumeGame = () => {
      this.gameState = this.STATE.PLAY;
      this.ui.overlay.style.display = 'none';
    };

    window.closeStats = () => {
      this.ui.statsOverlay.style.display = 'none';
      if (this.gameState === this.STATE.PAUSE) {
        this.gameState = this.STATE.PLAY;
      }
    };
  }

  showCharSelect() {
    const charOrder = Object.keys(CHARACTERS);
    const cards = charOrder.map((key) => {
      const c = CHARACTERS[key];
      const locked = !this.save.isCharacterUnlocked(key);
      const abilityName = ABILITIES[c.ability]?.name || '';
      return `
        <div class="btn-char ${locked ? 'locked' : ''}" data-char="${key}" data-locked="${locked ? '1' : '0'}">
          <h3>${c.name}</h3>
          <small>${c.desc}</small>
          <span class="lock-tag">${this.save.unlockText(key)}</span>
          ${!locked ? `<span style="color:#8cf5ff;font-size:12px;margin-top:4px;display:block;">HABILIDAD: ${abilityName}</span>` : ''}
        </div>
      `;
    }).join('');

    this.ui.content.innerHTML = `
      <h1>MUTANT<br>THRONE</h1>
      <div class="subtitle">WASTELAND EDITION</div>
      <div class="credits">VICTORIAS: ${this.save.progress.clears}</div>
      <div style="color:#ffb86b; font-size:18px; margin:8px 0 14px 0;">OBJETIVO: LLEGA A LA ZONA ${this.waveSystem.finalZone} Y DERROTA AL JEFE FINAL</div>
      <div class="char-select-container">${cards}</div>
      <button class="btn-main" id="start-btn">INICIAR</button>
    `;
    this.ui.overlay.style.display = 'flex';

    const unlocked = charOrder.filter(k => this.save.isCharacterUnlocked(k));
    let selectedChar = unlocked[0] || 'fish';

    const charButtons = document.querySelectorAll('.btn-char');
    const startSelectedChar = () => {
      this.audio.init();
      this.initGame(selectedChar);
    };

    const selectChar = (btn) => {
      if (!btn || btn.dataset.locked === '1') return;
      charButtons.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      selectedChar = btn.getAttribute('data-char');
    };

    charButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.dataset.locked === '1') return;
        if (btn.classList.contains('selected')) { startSelectedChar(); return; }
        selectChar(btn);
      });
      btn.addEventListener('touchstart', (e) => {
        e.stopPropagation();
        e.preventDefault();
        if (btn.dataset.locked === '1') return;
        if (btn.classList.contains('selected')) { startSelectedChar(); return; }
        selectChar(btn);
      }, { passive: false });
    });

    const selectedBtn = document.querySelector(`.btn-char[data-char="${selectedChar}"]`);
    if (selectedBtn) selectedBtn.classList.add('selected');

    document.getElementById('start-btn').addEventListener('click', startSelectedChar);
    document.getElementById('start-btn').addEventListener('touchstart', (e) => {
      e.stopPropagation();
      e.preventDefault();
      startSelectedChar();
    }, { passive: false });
  }

  initGame(charKey) {
    const c = CHARACTERS[charKey];
    if (!c || !this.save.isCharacterUnlocked(charKey)) return;

    this.player = new Player(this.renderer.width / 2, this.renderer.height / 2, charKey, this.isMobile);
    
    // Ajustes para móvil: más vida, más iframe, cámara más alejada
    if (this.isMobile) {
      this.player.maxHp = Math.floor(this.player.maxHp * 1.5);
      this.player.hp = this.player.maxHp;
      this.player.r = 16; // Jugador ligeramente más grande para mejor visibilidad
      this.player.baseStats.maxHp = this.player.maxHp;
    }
    
    this.bullets = [];
    this.enemies = [];
    this.particles = [];
    this.texts = [];
    this.cam = { x: 0, y: 0, shake: 0, offX: 0, offY: 0 };
    this.levelingUp = false;
    this.victoryCounted = false;
    this.pendingWeapon = null;
    this.waveSystem.reset();
    this.lootSystem.reset();

    this.props = this.levelGenerator.generate(1);
    this.waveSystem.startWave(this.renderer.width, this.renderer.height, this.getCurrentBiome());
    this.lootSystem.spawnChests(1, this.renderer.width, this.renderer.height, this.player.x, this.player.y);
    this.lootSystem.spawnWeaponCrate(1, this.renderer.width, this.renderer.height);

    if (this.waveSystem.boss) {
      this.enemies.push(this.waveSystem.boss);
    }

    this.save.recordRun(0, 1);
    this.gameState = this.STATE.PLAY;
    this.ui.overlay.style.display = 'none';
    this.updateHUD();
  }

  getCurrentBiome() {
    return BIOMES[(this.waveSystem.wave - 1) % BIOMES.length];
  }

  gameLoop(timestamp) {
    if (!this.lastTime) this.lastTime = timestamp;
    let frameTime = (timestamp - this.lastTime) / 1000;
    if (frameTime > 0.25) frameTime = 0.25;
    this.lastTime = timestamp;

    this.accumulator += frameTime;

    while (this.accumulator >= this.step) {
      if (this.gameState === this.STATE.PLAY) this.update();
      this.accumulator -= this.step;
    }

    this.draw();
    requestAnimationFrame((t) => this.gameLoop(t));
  }

  update() {
    if (this.waveSystem.isLevelTransition) return;
    this.renderer.update();

    if (this.input.consumePause()) {
      this.pause();
      return;
    }

    const switchSlot = this.input.consumeSwitchSlot();
    if (switchSlot >= 0) {
      this.player.switchSlot(switchSlot);
      this.triggerWeaponSwapAnimation();
      this.updateHUD();
    }

    const scroll = this.input.consumeScroll();
    if (scroll !== 0) {
      this.player.nextSlot();
      this.triggerWeaponSwapAnimation();
      this.updateHUD();
    }

    const spawnResult = this.waveSystem.update();
    if (spawnResult === 'spawn') {
      const enemy = this.waveSystem.spawnEnemy(
        this.renderer.width, this.renderer.height,
        this.player.x, this.player.y,
        this.getCurrentBiome()
      );
      this.enemies.push(enemy);
      this.waveSystem.enemiesSpawned();
    }

    this.ui.waveTimer.textContent = `${Math.ceil(this.waveSystem.waveTimer)}s`;

    if (this.waveSystem.allEnemiesDead(this.enemies) && !this.waveSystem.portal) {
      const portal = this.waveSystem.openPortal(this.renderer.width, this.renderer.height);
      this.addFloatingText(portal.x, portal.y, "PORTAL ABIERTO", '#b794f6', 45, 1.5);
    }

    this.player.update(this.input, this.renderer.width, this.renderer.height, this.props, this.lootSystem.lootChests);

    const weapon = WEAPONS[this.player.weapon];
    const aim = this.input.getAim(this.player.x, this.player.y);
    this.player.angle = aim.angle;

    this.cam.offX += (aim.aimDx - this.cam.offX) * 0.08;
    this.cam.offY += (aim.aimDy - this.cam.offY) * 0.08;

    if (this.player.reload > 0) {
      const reloadMul = this.player.getReloadMultiplier();
      const reloadTime = 60 * weapon.rate * reloadMul;
      const progress = 1 - (this.player.reload / reloadTime);
      if (progress > 0) {
        this.ui.reloadIndicator.style.display = 'block';
        this.ui.reloadFill.style.width = `${progress * 100}%`;
      } else {
        this.ui.reloadIndicator.style.display = 'none';
      }
    } else {
      this.ui.reloadIndicator.style.display = 'none';
    }

    if (this.input.isShooting() && this.player.canShoot()) {
      this.shoot(this.player.angle, weapon, false);
    }

    if (this.input.consumeMelee() && this.player.ammo[weapon.type] < weapon.cost) {
      this.meleeAttack(this.player.angle);
    }

    if (this.input.consumeAbility()) {
      this.useAbility();
    }

    this.updateBullets();
    this.updateEnemies();

    const lootResult = this.lootSystem.update(this.player, this.renderer.width, this.renderer.height, this.ui, this.audio);
    if (lootResult) {
      if (lootResult.type === 'heal') {
        this.addFloatingText(this.player.x, this.player.y - 25, `+${lootResult.amount} HP`, '#42b883', 45);
      } else if (lootResult.type === 'weapon') {
        this.handleWeaponPickup(lootResult.weapon);
      } else if (lootResult.type === 'ammo') {
        this.addFloatingText(this.player.x, this.player.y - 25, `+MUNICION`, '#42b883', 35);
      }
      this.updateHUD();
    }

    this.particles = this.particles.filter(p => p.update());
    this.texts = this.texts.filter(t => { t.y -= 1.2 * t.speed; t.life--; return t.life > 0; });

    this.waveSystem.updatePortal();
    if (this.waveSystem.portal && this.waveSystem.portal.open) {
      const p = this.waveSystem.portal;
      if (Math.hypot(this.player.x - p.x, this.player.y - p.y) < 35) {
        this.levelComplete();
      }
    }

    this.updateHUD();

    if (this.cam.shake > 0) {
      this.cam.shake *= 0.85;
      if (this.cam.shake < 0.5) this.cam.shake = 0;
    }

    this.input.updateTimers();

    this.difficultyDirector.update(
      this.player.hp / this.player.maxHp,
      this.player.score / 100,
      0
    );
  }

  handleWeaponPickup(weaponKey) {
    const weaponName = WEAPONS[weaponKey].name;
    
    if (this.player.hasEmptySlot()) {
      const result = this.player.equipWeapon(weaponKey);
      if (result === 'equipped') {
        this.addFloatingText(this.player.x, this.player.y - 35, `${weaponName} EQUIPADA`, '#8cf5ff', 50);
        this.audio.playPickup(true);
      }
    } else {
      this.pendingWeapon = weaponKey;
      this.showWeaponChoice();
    }
  }

  showWeaponChoice() {
    this.gameState = this.STATE.WEAPON_CHOICE;
    const w1 = this.player.weaponSlots[0] ? WEAPONS[this.player.weaponSlots[0]].name : 'VACÍO';
    const w2 = this.player.weaponSlots[1] ? WEAPONS[this.player.weaponSlots[1]].name : 'VACÍO';
    const newW = WEAPONS[this.pendingWeapon].name;

    this.ui.content.innerHTML = `
      <h1>SUSTITUIR ARMA</h1>
      <div class="subtitle">ELIGE QUÉ ARMA REEMPLAZAR</div>
      <div style="margin:20px 0; color:#fff; font-size:18px;">NUEVA: ${newW}</div>
      <div class="char-select-container">
        <button class="btn-char" id="slot1-btn">
          <h3>SLOT 1</h3>
          <small>${w1}</small>
        </button>
        <button class="btn-char" id="slot2-btn">
          <h3>SLOT 2</h3>
          <small>${w2}</small>
        </button>
      </div>
      <button class="btn-main" id="cancel-btn">CANCELAR</button>
    `;
    this.ui.overlay.style.display = 'flex';

    document.getElementById('slot1-btn').onclick = () => {
      this.player.replaceSlot(0, this.pendingWeapon);
      this.addFloatingText(this.player.x, this.player.y - 35, `${newW} EQUIPADA`, '#8cf5ff', 50);
      this.audio.playPickup(true);
      this.pendingWeapon = null;
      this.gameState = this.STATE.PLAY;
      this.ui.overlay.style.display = 'none';
      this.updateHUD();
    };

    document.getElementById('slot2-btn').onclick = () => {
      this.player.replaceSlot(1, this.pendingWeapon);
      this.addFloatingText(this.player.x, this.player.y - 35, `${newW} EQUIPADA`, '#8cf5ff', 50);
      this.audio.playPickup(true);
      this.pendingWeapon = null;
      this.gameState = this.STATE.PLAY;
      this.ui.overlay.style.display = 'none';
      this.updateHUD();
    };

    document.getElementById('cancel-btn').onclick = () => {
      this.pendingWeapon = null;
      this.gameState = this.STATE.PLAY;
      this.ui.overlay.style.display = 'none';
    };
  }

  updateBullets() {
    for (let i = this.bullets.length - 1; i >= 0; i--) {
      const b = this.bullets[i];
      if (!b.update() || b.isOffscreen(this.renderer.width, this.renderer.height)) {
        this.bullets.splice(i, 1);
        continue;
      }

      if (Math.random() > 0.6) {
        this.particles.push(new Particle(
          b.x, b.y,
          -Math.cos(b.a) * 1.5, -Math.sin(b.a) * 1.5,
          8, b.color, 2, true
        ));
      }

      let hit = false;

      for (const p of this.props) {
        if (Collision.rectCircle(p, { x: b.x, y: b.y, r: b.size || 4 })) {
          hit = true;
          this.createExplosion(b.x, b.y, 3, b.color);
          break;
        }
      }

      if (b.isEnemy) {
        if (!hit && Collision.circleCircle(b.x, b.y, b.size || 4, this.player.x, this.player.y, this.player.r)) {
          hit = true;
          this.damagePlayer(b.dmg);
          this.createExplosion(b.x, b.y, 4, '#ff4444');
        }
      } else {
        if (!hit) {
          for (let k = this.lootSystem.lootChests.length - 1; k >= 0; k--) {
            const c = this.lootSystem.lootChests[k];
            const cx = c.x + c.w / 2;
            const cy = c.y + c.h / 2;
            if (Math.hypot(b.x - cx, b.y - cy) < 15) {
              hit = true;
              this.createExplosion(cx, cy, 8, c.type === 'rare' ? '#8cf5ff' : '#42b883');
              this.lootSystem.lootChests.splice(k, 1);
              this.giveAmmo(cx, cy, c.type === 'rare');
            }
          }
        }

        if (!hit) {
          for (let j = this.enemies.length - 1; j >= 0; j--) {
            const e = this.enemies[j];
            if (Collision.circleCircle(b.x, b.y, b.size || 4, e.x, e.y, e.r)) {
              e.hp -= b.dmg;
              e.vx += Math.cos(b.a) * 5;
              e.vy += Math.sin(b.a) * 5;
              e.hitFlash = 8;

              this.createExplosion(e.x, e.y, 4, e.isBoss ? (e.primaryColor || '#ff6b6b') : ENEMIES[e.type].color);
              this.addFloatingText(e.x, e.y - 15, b.crit ? `${b.dmg}!` : b.dmg, b.crit ? "#ff7cf6" : "#fff", 25);

              if (this.player.lifeSteal > 0) {
                const heal = Math.max(0, Math.floor(b.dmg * this.player.lifeSteal));
                if (heal > 0) this.player.hp = Math.min(this.player.maxHp, this.player.hp + heal);
              }

              if (b.explosive) {
                this.createExplosion(b.x, b.y, 15, '#ff8844');
                for (const en of this.enemies) {
                  if (en !== e && Math.hypot(en.x - b.x, en.y - b.y) < b.explosionRadius) {
                    en.hp -= b.dmg * 0.5;
                    en.hitFlash = 8;
                  }
                }
              }

              hit = !(b.pierce > 0);
              if (b.pierce > 0) b.pierce--;

              if (e.hp <= 0) this.killEnemy(e, j, false);
              if (hit) break;
            }
          }
        }
      }

      if (hit) {
        this.bullets.splice(i, 1);
        this.createExplosion(b.x, b.y, 5, b.color);
        this.audio.playHit();
      }
    }
  }

  updateEnemies() {
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      const moveResult = e.update(this.player.x, this.player.y);

      if (e.isBoss) {
        if (e.shouldAttack()) {
          const atk = e.getNextAttack();
          this.executeBossAttack(e, atk, e.angle);
        }
      } else {
        if (e.attackStyle !== 'none' && e.shouldShoot() && moveResult.dist < e.preferredDist + 180) {
          this.fireEnemyAttack(e);
          e.reload = e.getReloadTime();
        }
      }

      if (moveResult.dist < e.r + this.player.r && this.player.iframe <= 0) {
        const touchDmg = e.isBoss ? 34 : (e.type === 'tank' ? 22 : (e.type === 'scorpion' ? 20 : 15));
        this.damagePlayer(touchDmg);
        const push = e.isBoss ? 15 : 10;
        this.player.x -= Math.cos(e.angle) * push;
        this.player.y -= Math.sin(e.angle) * push;
      }
    }
  }

  fireEnemyAttack(e) {
    const data = ENEMIES[e.type];
    const dmgBase = e.type === 'tank' ? 11 : (e.type === 'spike' ? 12 : 10);
    const speedBase = e.type === 'tank' ? 6.4 : 8.1;
    const dmg = e.trait === 'sniper' ? dmgBase + 3 : dmgBase;
    const speed = e.trait === 'sniper' ? speedBase + 1.6 : speedBase;

    this.fireEnemyPattern(e.x, e.y, e.angle, { dmg, speed, count: 1, spread: 0.02, style: e.attackStyle });
  }

  fireEnemyPattern(ox, oy, baseAngle, spec) {
    const style = spec.style || 'single';
    const { dmg, speed, count, spread } = spec;

    if (style === 'single') {
      this.spawnEnemyBullet(ox, oy, baseAngle, dmg, speed);
    } else if (style === 'burst2') {
      this.spawnEnemyBullet(ox, oy, baseAngle - 0.05, dmg, speed);
      this.spawnEnemyBullet(ox, oy, baseAngle + 0.05, dmg, speed);
    } else if (style === 'burst3') {
      for (let i = 0; i < 3; i++) {
        const s = (Math.random() - 0.5) * spread;
        this.spawnEnemyBullet(ox, oy, baseAngle + s, dmg, speed);
      }
    } else if (style === 'spread3') {
      for (let i = 0; i < 3; i++) {
        const s = (Math.random() - 0.5) * spread;
        this.spawnEnemyBullet(ox, oy, baseAngle + s, dmg, speed - 0.3);
      }
    } else if (style === 'spread5') {
      for (let i = 0; i < 5; i++) {
        const s = (Math.random() - 0.5) * spread;
        this.spawnEnemyBullet(ox, oy, baseAngle + s, dmg - 1, speed - 0.6);
      }
    } else if (style === 'snipe') {
      this.spawnEnemyBullet(ox, oy, baseAngle, dmg + 3, speed + 1.8);
    }
  }

  spawnEnemyBullet(x, y, angle, dmg, speed) {
    this.bullets.push(new Bullet(x, y, angle, speed, dmg, 80, '#ff4444', true, 6));
    this.audio.playEnemyShoot();
  }

  executeBossAttack(e, attackName, targetAngle) {
    const fire = (angle, dmg = 13, speed = 8, count = 1, spread = 0, size = 6) => {
      for (let i = 0; i < count; i++) {
        const s = (Math.random() - 0.5) * spread;
        this.bullets.push(new Bullet(e.x, e.y, angle + s, speed, dmg, 80, Math.random() > 0.5 ? (e.primaryColor || '#ff4444') : (e.secondaryColor || '#ff8800'), true, size));
      }
    };

    switch (attackName) {
      case 'fan5': for (let i = -2; i <= 2; i++) fire(targetAngle + i * 0.14, 13, 8); break;
      case 'fan7': for (let i = -3; i <= 3; i++) fire(targetAngle + i * 0.12, 12, 8.2); break;
      case 'ring8': for (let i = 0; i < 8; i++) fire((i / 8) * Math.PI * 2 + e.phaseSpin, 11, 7.2); break;
      case 'ring12': for (let i = 0; i < 12; i++) fire((i / 12) * Math.PI * 2 + e.phaseSpin, 10, 7); break;
      case 'ring16': for (let i = 0; i < 16; i++) fire((i / 16) * Math.PI * 2 + e.phaseSpin, 9, 6.8); break;
      case 'spiralCW': for (let i = 0; i < 6; i++) fire(e.phaseSpin + i * 0.35, 11, 8.4); break;
      case 'spiralCCW': for (let i = 0; i < 6; i++) fire(-e.phaseSpin - i * 0.35, 11, 8.4); break;
      case 'doubleSpiral': for (let i = 0; i < 6; i++) { fire(e.phaseSpin + i * 0.32, 10, 8); fire(-e.phaseSpin - i * 0.32, 10, 8); } break;
      case 'cross4': [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5].forEach(a => fire(a + e.phaseSpin, 12, 8)); break;
      case 'xCross4': [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75].forEach(a => fire(a + e.phaseSpin, 12, 8)); break;
      case 'sniper3': for (let i = -1; i <= 1; i++) fire(targetAngle + i * 0.03, 18, 9.5); break;
      case 'sniper5': for (let i = -2; i <= 2; i++) fire(targetAngle + i * 0.03, 17, 9.4); break;
      case 'waveLeftRight': for (let i = 0; i < 6; i++) fire(targetAngle - 0.45 + i * 0.16, 11, 8.2); break;
      case 'waveRightLeft': for (let i = 0; i < 6; i++) fire(targetAngle + 0.45 - i * 0.16, 11, 8.2); break;
      case 'shotgun9': for (let i = 0; i < 9; i++) { const s = (Math.random() - 0.5) * 0.62; fire(targetAngle + s, 11, 7.8); } break;
      case 'burstLine': for (let i = 0; i < 5; i++) fire(targetAngle, 10 + i, 7 + i * 0.45); break;
      case 'orbitBurst': for (let i = 0; i < 10; i++) fire((i / 10) * Math.PI * 2 + e.phaseSpin * 1.4, 10, 7.2); break;
      case 'pulseNova': for (let i = 0; i < 14; i++) fire((i / 14) * Math.PI * 2, 12, 6.2 + (i % 2)); break;
      case 'mineDrop': for (let i = 0; i < 3; i++) fire(targetAngle + (Math.random() - 0.5) * 0.9, 14, 5.5); break;
      case 'dashSpray': for (let i = -4; i <= 4; i++) fire(targetAngle + i * 0.09, 10, 8.6); break;
      default: fire(targetAngle, 12, 8); break;
    }
    this.audio.playEnemyShoot();
  }

  shoot(angle, w, isEnemy, sourceX, sourceY) {
    if (!isEnemy) {
      if (this.player.ammo[w.type] >= w.cost) {
        if (Math.random() >= (this.player.ammoSaveChance || 0)) {
          this.player.ammo[w.type] -= w.cost;
        }
        const reloadMul = this.player.getReloadMultiplier();
        this.player.reload = 60 * w.rate * reloadMul;
        this.cam.shake = 4 + (w.dmg / 6);

        this.player.x -= Math.cos(angle) * 1.5;
        this.player.y -= Math.sin(angle) * 1.5;
        this.audio.playPlayerShot(w.type);

        this.createExplosion(
          this.player.x + Math.cos(angle) * 18,
          this.player.y + Math.sin(angle) * 18,
          w.type === 'shell' ? 6 : 3,
          WEAPON_COLORS[w.type]
        );

        const extraShot = Math.random() < (this.player.extraProjectileChance || 0) ? 1 : 0;
        for (let i = 0; i < w.count + extraShot; i++) {
          const spread = (Math.random() - 0.5) * w.spread * (this.player.spreadMult || 1);
          const dmgBoost = ((w.type === 'energy') ? (this.player.plasmaBonus || 1) : 1) * (this.player.damageMult || 1);
          const isCrit = Math.random() < (this.player.critChance || 0);
          const finalDmg = Math.round(w.dmg * dmgBoost * (isCrit ? (this.player.critMult || 1.8) : 1));
          const speedMul = (w.type === 'energy') ? (this.player.energySpeedMult || 1) : 1;
          const bulletColor = isCrit ? '#ff7cf6' : WEAPON_COLORS[w.type];
          const bulletSize = isCrit ? ((w.type === 'energy' ? 8 : 5) * (this.player.bulletSizeMult || 1) * 1.3) : ((w.type === 'energy' ? 8 : 5) * (this.player.bulletSizeMult || 1));
          this.bullets.push(new Bullet(
            this.player.x + Math.cos(angle) * 18,
            this.player.y + Math.sin(angle) * 18,
            angle + spread,
            w.speed * speedMul,
            finalDmg,
            70,
            bulletColor,
            false,
            bulletSize,
            isCrit,
            Math.random() < (this.player.pierceChance || 0) ? 1 : (w.pierce || 0),
            w.explosive || false,
            w.explosionRadius || 0
          ));
        }
        this.updateHUD();
      } else {
        this.meleeAttack(angle);
      }
    }
  }

  meleeAttack(angle) {
    this.player.reload = 40;
    this.cam.shake = 12;
    this.audio.playMelee();

    const bashX = this.player.x + Math.cos(angle) * 28;
    const bashY = this.player.y + Math.sin(angle) * 28;

    this.createExplosion(bashX, bashY, 12, '#ffffff');

    for (let i = -3; i <= 3; i++) {
      const spread = i * 0.2;
      this.particles.push(new Particle(
        bashX, bashY,
        Math.cos(angle + spread) * 8, Math.sin(angle + spread) * 8,
        15, '#ffffff', 4, true
      ));
    }

    this.addFloatingText(this.player.x, this.player.y - 30, "¡GOLPE!", "#fff", 35);

    for (let j = this.enemies.length - 1; j >= 0; j--) {
      const e = this.enemies[j];
      const d = Math.hypot(bashX - e.x, bashY - e.y);
      if (d < e.r + 25) {
        e.hp -= 25;
        e.vx += Math.cos(angle) * 12;
        e.vy += Math.sin(angle) * 12;
        e.hitFlash = 10;
        this.createExplosion(e.x, e.y, 8, '#ffffff');
        if (e.hp <= 0) this.killEnemy(e, j, true);
      }
    }

    for (let k = this.lootSystem.lootChests.length - 1; k >= 0; k--) {
      const c = this.lootSystem.lootChests[k];
      const cx = c.x + c.w / 2;
      const cy = c.y + c.h / 2;
      if (Math.hypot(bashX - cx, bashY - cy) < 35) {
        this.createExplosion(cx, cy, 10, c.type === 'rare' ? '#8cf5ff' : '#42b883');
        this.lootSystem.lootChests.splice(k, 1);
        this.giveAmmo(cx, cy, c.type === 'rare');
      }
    }
  }

  useAbility() {
    if (!this.player.ability) return;
    const abilityDef = ABILITIES[this.player.ability];
    if (!abilityDef) return;
    
    if (!this.player.useAbility()) {
      this.addFloatingText(this.player.x, this.player.y - 30, 'COOLDOWN', '#ff4444', 20);
      return;
    }
    
    this.audio.playAbility();
    abilityDef.execute(this);
  }

  giveAmmo(x, y, isRare) {
    const w = WEAPONS[this.player.weapon];
    let amount = 0;
    if (isRare) {
      amount = w.type === 'shell' ? 12 : (w.type === 'energy' ? 15 : (w.type === 'explosive' ? 5 : 30));
      this.addFloatingText(x, y + 15, "¡RARO!", '#8cf5ff', 40);
    } else {
      amount = w.type === 'shell' ? 6 : (w.type === 'energy' ? 8 : (w.type === 'explosive' ? 2 : 20));
    }
    this.player.ammo[w.type] += amount;
    this.addFloatingText(x, y - 10, `+${amount} ${w.type.toUpperCase()}`, '#42b883', 35);
    this.audio.playPickup(isRare);
    this.updateHUD();
  }

  damagePlayer(amount) {
    const result = this.player.takeDamage(amount);
    if (result === 'dodged') {
      this.addFloatingText(this.player.x, this.player.y - 24, 'ESQUIVA', '#ffffff', 26, 1);
      return;
    }
    if (result === 'hit') {
      this.cam.shake = 18;
      document.body.classList.add('hit-flash');
      setTimeout(() => document.body.classList.remove('hit-flash'), 300);

      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2;
        this.particles.push(new Particle(
          this.player.x, this.player.y,
          Math.cos(angle) * 4, Math.sin(angle) * 4,
          15, '#ff4444', 4, true
        ));
      }

      this.updateHUD();
      this.audio.playExplosion();
    }
    if (result === 'dead') {
      this.gameOver();
    }
  }

  killEnemy(e, index, meleeKill) {
    const data = e.isBoss ? null : ENEMIES[e.type];
    const xpGain = e.isBoss ? 120 : (data ? data.xp : 15);
    const scoreGain = e.isBoss ? 900 : (data ? data.score : 100);

    this.player.score += scoreGain;
    this.player.xp += xpGain;

    this.enemies.splice(index, 1);
    this.createExplosion(e.x, e.y, 12, '#ffffff');
    this.cam.shake += e.isBoss ? 16 : 8;

    if (e.isBoss) {
      this.ui.bossHud.style.display = 'none';
      if (this.waveSystem.wave === this.waveSystem.finalZone) this.waveSystem.bossDefeated = true;
      this.addFloatingText(e.x, e.y - 25, 'JEFE ABATIDO', '#ff4444', 70, 1.1);
    }

    if (this.player.xp >= this.player.nextXp) {
      this.player.xp -= this.player.nextXp;
      this.player.nextXp = Math.floor(this.player.nextXp * 1.25);
      this.player.lvl++;
      this.addFloatingText(this.player.x, this.player.y, `NIVEL ${this.player.lvl}!`, '#b794f6', 60, 1.5);
      this.audio.playLevelUp();
      this.levelingUp = true;
      this.gameState = this.STATE.PAUSE;
      this.mutationSystem.showChoice(this.player, this.ui, () => {
        this.levelingUp = false;
        this.gameState = this.STATE.PLAY;
      });
    }

    this.lootSystem.dropFromEnemy(e.x, e.y, meleeKill);
    this.giveAmmo(e.x, e.y, meleeKill || Math.random() < 0.2);
    this.updateHUD();
  }

  levelComplete() {
    const result = this.waveSystem.levelComplete();
    if (result === 'victory') {
      if (!this.victoryCounted) {
        this.victoryCounted = true;
        this.save.recordVictory();
      }
      this.gameState = this.STATE.GAMEOVER;
      this.ui.content.innerHTML = `
        <h1 style="color:#42b883">VICTORIA</h1>
        <div class="subtitle">OBJETIVO COMPLETADO</div>
        <div style="margin:20px 0; color:#aaa; font-size:18px;">
          <div>Zona final: ${this.waveSystem.wave}</div>
          <div>Puntuacion: ${this.player.score}</div>
          <div>Nivel: ${this.player.lvl}</div>
          <div>Victorias totales: ${this.save.progress.clears}</div>
        </div>
        <button class="btn-main" onclick="window.retryGame()">JUGAR OTRA VEZ</button>
      `;
      this.ui.overlay.style.display = 'flex';
      this.updateHUD();
      return;
    }

    if (result === 'next') {
      this.player.x = this.renderer.width / 2;
      this.player.y = this.renderer.height / 2;
      this.bullets = [];
      this.enemies = [];
      this.lootSystem.medkits = [];
      this.lootSystem.weaponCrates = [];
      this.lootSystem.ammoCrates = [];
      this.texts = [];
      this.ui.enemiesCount.style.display = 'none';

      if (this.waveSystem.wave % 2 === 0) {
        const keys = Object.keys(WEAPONS);
        const oldWeapon = this.player.weapon;
        do {
          this.player.weapon = keys[Math.floor(Math.random() * keys.length)];
        } while (this.player.weapon === oldWeapon && keys.length > 1);
        const w = WEAPONS[this.player.weapon];
        this.player.ammo[w.type] += w.type === 'shell' ? 15 : (w.type === 'energy' ? 20 : (w.type === 'explosive' ? 5 : 50));
        this.addFloatingText(this.player.x, this.player.y - 40, `${WEAPONS[this.player.weapon].name}`, '#f6d48b', 60);
      }

      this.addFloatingText(this.renderer.width / 2, this.renderer.height / 2 - 30, `ZONA ${this.waveSystem.wave - 1} COMPLETADA`, '#42b883', 60, 1);

      setTimeout(() => {
        this.props = this.levelGenerator.generate(this.waveSystem.wave);
        this.waveSystem.startWave(this.renderer.width, this.renderer.height, this.getCurrentBiome());
        this.lootSystem.spawnChests(this.waveSystem.wave, this.renderer.width, this.renderer.height, this.player.x, this.player.y);
        this.lootSystem.spawnWeaponCrate(this.waveSystem.wave, this.renderer.width, this.renderer.height);
        if (this.waveSystem.boss) this.enemies.push(this.waveSystem.boss);
        this.updateHUD();
      }, 1500);
    }
  }

  pause() {
    this.gameState = this.STATE.PAUSE;
    this.ui.content.innerHTML = `
      <h1>PAUSA</h1>
      <div style="margin:20px 0; color:#ccc; font-size:20px;">
        <div>Zona: ${this.waveSystem.wave}</div>
        <div>Puntuación: ${this.player.score}</div>
        <div>Nivel: ${this.player.lvl}</div>
      </div>
      <button class="btn-main" onclick="window.resumeGame()">CONTINUAR</button>
    `;
    this.ui.overlay.style.display = 'flex';
  }

  showStats() {
    const prevState = this.gameState;
    this.gameState = this.STATE.PAUSE;
    
    const stats = this.player.getStats();
    
    const formatChange = (change, percent, invert = false) => {
      if (Math.abs(change) < 0.001) return '<span class="stat-change neutral">--</span>';
      const isPositive = invert ? change < 0 : change > 0;
      const className = isPositive ? 'positive' : 'negative';
      const sign = change > 0 ? '+' : '';
      return `<span class="stat-change ${className}">${sign}${percent}%</span>`;
    };
    
    this.ui.statsContent.innerHTML = `
      <h2>ESTADÍSTICAS</h2>
      <div class="stat-item">
        <span class="stat-label">VIDA MÁXIMA</span>
        <span class="stat-value">${Math.floor(stats.maxHp.current)} ${formatChange(stats.maxHp.change, stats.maxHp.percent)}</span>
      </div>
      <div class="stat-item">
        <span class="stat-label">VELOCIDAD</span>
        <span class="stat-value">${stats.speed.current.toFixed(2)} ${formatChange(stats.speed.change, stats.speed.percent)}</span>
      </div>
      <div class="stat-item">
        <span class="stat-label">DAÑO</span>
        <span class="stat-value">x${stats.damage.current.toFixed(2)} ${formatChange(stats.damage.change, stats.damage.percent)}</span>
      </div>
      <div class="stat-item">
        <span class="stat-label">REDUCCIÓN DAÑO</span>
        <span class="stat-value">${(stats.damageReduction.current * 100).toFixed(0)}% ${formatChange(stats.damageReduction.change, stats.damageReduction.percent)}</span>
      </div>
      <div class="stat-item">
        <span class="stat-label">ESQUIVA</span>
        <span class="stat-value">${(stats.dodge.current * 100).toFixed(0)}% ${formatChange(stats.dodge.change, stats.dodge.percent)}</span>
      </div>
      <div class="stat-item">
        <span class="stat-label">CRÍTICO</span>
        <span class="stat-value">${(stats.critChance.current * 100).toFixed(0)}% ${formatChange(stats.critChance.change, stats.critChance.percent)}</span>
      </div>
      <div class="stat-item">
        <span class="stat-label">MULT. CRÍTICO</span>
        <span class="stat-value">x${stats.critMult.current.toFixed(2)} ${formatChange(stats.critMult.change, stats.critMult.percent)}</span>
      </div>
      <div class="stat-item">
        <span class="stat-label">VEL. RECARGA</span>
        <span class="stat-value">${((1 - stats.reloadSpeed.current) * 100).toFixed(0)}% ${formatChange(stats.reloadSpeed.change, stats.reloadSpeed.percent, true)}</span>
      </div>
      <div class="stat-item">
        <span class="stat-label">PERFORACIÓN</span>
        <span class="stat-value">${(stats.pierceChance.current * 100).toFixed(0)}% ${formatChange(stats.pierceChance.change, stats.pierceChance.percent)}</span>
      </div>
      <div class="stat-item">
        <span class="stat-label">ROBO DE VIDA</span>
        <span class="stat-value">${(stats.lifeSteal.current * 100).toFixed(0)}% ${formatChange(stats.lifeSteal.change, stats.lifeSteal.percent)}</span>
      </div>
      <button id="closeStatsBtn" onclick="window.closeStats()">CERRAR</button>
    `;
    
    this.ui.statsOverlay.style.display = 'flex';
  }

  gameOver() {
    this.gameState = this.STATE.GAMEOVER;
    this.save.recordRun(this.player.score, this.waveSystem.wave);
    this.ui.content.innerHTML = `
      <h1 style="color:#ff4444">DERROTA</h1>
      <div class="subtitle">Zona ${this.waveSystem.wave} - Puntuación: ${this.player.score}</div>
      <div style="margin:20px 0; color:#aaa; font-size:18px;">
        <div>Enemigos eliminados: ${Math.floor(this.player.score / 100)}</div>
        <div>Nivel alcanzado: ${this.player.lvl}</div>
      </div>
      <button class="btn-main" onclick="window.retryGame()">REINTENTAR</button>
    `;
    this.ui.overlay.style.display = 'flex';
    this.audio.playExplosion();
  }

  createExplosion(x, y, count, color) {
    if (this.particles.length > 1200) this.particles.splice(0, this.particles.length - 1200);

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 6;
      this.particles.push(new Particle(
        x, y,
        Math.cos(angle) * speed, Math.sin(angle) * speed,
        12 + Math.random() * 8,
        color,
        3 + Math.random() * 4,
        true
      ));
    }

    for (let i = 0; i < 3; i++) {
      this.particles.push(new Particle(x, y, 0, 0, 18, '#ffffff', 5 + Math.random() * 4, true));
    }
  }

  addFloatingText(x, y, text, color, life = 40, speed = 1) {
    if (this.texts.length > 200) this.texts.splice(0, this.texts.length - 200);
    this.texts.push({ x, y, text, color, life, speed });
  }

  triggerWeaponSwapAnimation() {
    const weaponDisplay = this.ui.weapon;
    const weaponDisplay2 = this.ui.weapon2;
    
    if (weaponDisplay) {
      weaponDisplay.classList.remove('swapping');
      void weaponDisplay.offsetWidth;
      weaponDisplay.classList.add('swapping');
      setTimeout(() => weaponDisplay.classList.remove('swapping'), 400);
    }
    
    if (weaponDisplay2) {
      weaponDisplay2.classList.remove('swapping');
      void weaponDisplay2.offsetWidth;
      weaponDisplay2.classList.add('swapping');
      setTimeout(() => weaponDisplay2.classList.remove('swapping'), 400);
    }
  }

  updateHUD() {
    const hpPercent = (this.player.hp / this.player.maxHp) * 100;
    this.ui.hpText.innerText = `${Math.floor(this.player.hp)}/${this.player.maxHp}`;
    this.ui.hpBar.style.width = `${hpPercent}%`;

    if (hpPercent < 25) {
      this.ui.hpBar.style.background = 'linear-gradient(90deg, #ff4444, #ff0000)';
    } else if (hpPercent < 50) {
      this.ui.hpBar.style.background = 'linear-gradient(90deg, #ff9900, #ff5500)';
    } else {
      this.ui.hpBar.style.background = 'linear-gradient(90deg, #42b883, #2d8b5c)';
    }

    const xpPercent = (this.player.xp / this.player.nextXp) * 100;
    this.ui.xpBar.style.width = `${xpPercent}%`;
    this.ui.lvlText.innerText = this.player.lvl;

    const totalEnemies = this.enemies.length + this.waveSystem.enemiesToSpawn;
    this.ui.enemiesText.innerText = totalEnemies;

    const biome = this.getCurrentBiome();
    this.ui.areaText.innerText = `${biome.name} ${this.waveSystem.wave}`;
    this.ui.objectiveText.innerText = this.waveSystem.missionCompleted
      ? 'OBJETIVO COMPLETADO'
      : `OBJETIVO: LLEGA A LA ZONA ${this.waveSystem.finalZone}`;

    if (totalEnemies > 10) {
      this.ui.enemiesText.style.color = '#ff4444';
      this.ui.enemiesText.style.textShadow = `0 0 8px #ff4444`;
    } else if (totalEnemies > 5) {
      this.ui.enemiesText.style.color = '#ff9900';
      this.ui.enemiesText.style.textShadow = `0 0 5px #ff9900`;
    } else {
      this.ui.enemiesText.style.color = '#42b883';
      this.ui.enemiesText.style.textShadow = `0 0 3px #42b883`;
    }

    const w = WEAPONS[this.player.weapon];
    const ac = this.player.ammo[w.type];

    if (ac <= 0) {
      this.ui.ammoText.innerText = `¡SIN ${w.type.toUpperCase()}!`;
      this.ui.ammoText.style.color = '#ff4444';
      this.ui.ammoText.style.textShadow = `0 0 8px #ff4444`;
    } else if (ac <= 5) {
      this.ui.ammoText.innerText = `${w.type.toUpperCase()}: ${ac} ¡POCA!`;
      this.ui.ammoText.style.color = '#ff9900';
      this.ui.ammoText.style.textShadow = `0 0 6px #ff9900`;
    } else {
      this.ui.ammoText.innerText = `${w.type.toUpperCase()}: ${ac}`;
      this.ui.ammoText.style.color = '#42b883';
      this.ui.ammoText.style.textShadow = `0 0 4px #42b883`;
    }

    this.ui.weapon.innerText = this.player.weaponSlots[0] ? WEAPONS[this.player.weaponSlots[0]].name : 'VACÍO';
    this.ui.weapon.style.borderColor = this.player.weaponSlots[0] ? WEAPON_COLORS[WEAPONS[this.player.weaponSlots[0]].type] : '#555';
    
    if (this.player.weaponSlots[1]) {
      this.ui.weapon2.innerText = WEAPONS[this.player.weaponSlots[1]].name;
      this.ui.weapon2.style.borderColor = WEAPON_COLORS[WEAPONS[this.player.weaponSlots[1]].type];
      this.ui.weapon2.style.display = 'block';
    } else {
      this.ui.weapon2.style.display = 'none';
    }
    
    // Actualizar indicador visual de arma seleccionada
    if (this.player.currentSlot === 0) {
      this.ui.weapon.classList.add('active');
      this.ui.weapon.classList.remove('inactive');
      if (this.player.weaponSlots[1]) {
        this.ui.weapon2.classList.add('inactive');
        this.ui.weapon2.classList.remove('active');
      }
    } else {
      this.ui.weapon.classList.add('inactive');
      this.ui.weapon.classList.remove('active');
      if (this.player.weaponSlots[1]) {
        this.ui.weapon2.classList.add('active');
        this.ui.weapon2.classList.remove('inactive');
      }
    }

    if (this.player.ability) {
      const abilityDef = ABILITIES[this.player.ability];
      if (abilityDef) {
        this.ui.abilityIcon.innerText = abilityDef.icon;
        this.ui.abilityIcon.style.display = 'block';
        
        const cdPercent = this.player.abilityTimer / (this.player.abilityCooldown * 60);
        if (cdPercent > 0) {
          this.ui.abilityCooldown.style.width = `${cdPercent * 100}%`;
          this.ui.abilityCooldown.style.display = 'block';
        } else {
          this.ui.abilityCooldown.style.display = 'none';
        }
      }
    }

    if (this.waveSystem.boss && this.enemies.includes(this.waveSystem.boss) && this.waveSystem.boss.hp > 0) {
      this.ui.bossHud.style.display = 'block';
      this.ui.bossName.textContent = this.waveSystem.boss.name || 'BOSS';
      this.ui.bossBarFill.style.width = `${Math.max(0, (this.waveSystem.boss.hp / this.waveSystem.boss.maxHp) * 100)}%`;
    } else {
      this.ui.bossHud.style.display = 'none';
    }
  }

  draw() {
    const biome = this.getCurrentBiome();
    this.renderer.clear(biome);
    this.renderer.drawGrid(biome);
    this.renderer.drawBgElements(biome);
    this.renderer.applyCamera(this.cam);

    this.renderer.drawProps(this.props);
    this.renderer.drawLootChests(this.lootSystem.lootChests);
    this.renderer.drawMedkits(this.lootSystem.medkits);
    this.renderer.drawWeaponCrates(this.lootSystem.weaponCrates);
    this.renderer.drawAmmoCrates(this.lootSystem.ammoCrates);
    this.renderer.drawPortal(this.waveSystem.portal);
    this.renderer.drawEnemies(this.enemies);

    if (this.player && this.gameState !== this.STATE.MENU) {
      const weapon = WEAPONS[this.player.weapon];
      const charData = CHARACTERS[this.player.char];
      this.renderer.drawPlayer(this.player, weapon, charData);
    }

    this.renderer.drawBullets(this.bullets);
    this.renderer.drawParticles(this.particles);
    this.renderer.drawTexts(this.texts);

    if (this.input.joyR.active && this.gameState === this.STATE.PLAY && this.player) {
      const weapon = WEAPONS[this.player.weapon];
      const hasAmmo = this.player.ammo[weapon.type] >= weapon.cost;
      this.renderer.drawAimLine(this.player, this.player.angle, hasAmmo);
    }

    this.renderer.drawVignette();
    this.renderer.restoreCamera();
  }
}
