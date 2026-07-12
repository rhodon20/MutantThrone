class InputManager {
  constructor(canvas) {
    this.canvas = canvas;
    this.keys = { up: false, down: false, left: false, right: false };
    this.mouse = { x: 0, y: 0, down: false, active: false };
    this.joyL = { active: false, dx: 0, dy: 0, id: null, originX: 0, originY: 0 };
    this.joyR = { active: false, dx: 0, dy: 0, id: null, originX: 0, originY: 0, shootTimer: 0 };
    this.lastTouchAt = 0;
    this.mouseShootTimer = 0;
    this.abilityPressed = false;
    this.meleePressed = false;
    this.pausePressed = false;
    this.switchSlotRequest = -1;
    this.scrollRequest = 0;
    this.uiElements = {
      stickL: document.getElementById('stick-left'),
      stickR: document.getElementById('stick-right'),
      zoneL: document.getElementById('zone-left'),
      zoneR: document.getElementById('zone-right'),
      pauseBtn: document.getElementById('pause-btn'),
      muteBtn: document.getElementById('mute-btn')
    };
    
    // Gestos móviles
    this.lastLeftTouchTime = 0;
    this.doubleTapThreshold = 300; // ms
    this.abilityThreshold = 42; // umbral generoso para habilidad (de 50 max)
    this.abilityTriggered = false;
    
    this.setupListeners();
  }

  setupListeners() {
    window.addEventListener('keydown', (e) => this.onKeyDown(e));
    window.addEventListener('keyup', (e) => this.onKeyUp(e));
    window.addEventListener('mousemove', (e) => this.onMouseMove(e));
    window.addEventListener('mousedown', (e) => this.onMouseDown(e));
    window.addEventListener('mouseup', (e) => this.onMouseUp(e));
    window.addEventListener('contextmenu', (e) => e.preventDefault());
    window.addEventListener('wheel', (e) => {
      this.scrollRequest = e.deltaY > 0 ? 1 : -1;
    }, { passive: true });
    window.addEventListener('touchstart', (e) => this.onTouchStart(e), { passive: false });
    window.addEventListener('touchmove', (e) => this.onTouchMove(e), { passive: false });
    window.addEventListener('touchend', (e) => this.onTouchEnd(e), { passive: false });
    window.addEventListener('touchcancel', (e) => this.onTouchEnd(e), { passive: false });
  }

  onKeyDown(e) {
    const k = (e.key || '').toLowerCase();
    if (k === 'w' || k === 'arrowup') this.keys.up = true;
    if (k === 's' || k === 'arrowdown') this.keys.down = true;
    if (k === 'a' || k === 'arrowleft') this.keys.left = true;
    if (k === 'd' || k === 'arrowright') this.keys.right = true;
    if (k === 'p') this.pausePressed = true;
    if (k === ' ') this.meleePressed = true;
    if (k === '1') this.switchSlotRequest = 0;
    if (k === '2') this.switchSlotRequest = 1;
    if (k === 'tab') { e.preventDefault(); this.scrollRequest = 1; }
  }

  onKeyUp(e) {
    const k = (e.key || '').toLowerCase();
    if (k === 'w' || k === 'arrowup') this.keys.up = false;
    if (k === 's' || k === 'arrowdown') this.keys.down = false;
    if (k === 'a' || k === 'arrowleft') this.keys.left = false;
    if (k === 'd' || k === 'arrowright') this.keys.right = false;
  }

  onMouseMove(e) {
    this.mouse.x = e.clientX;
    this.mouse.y = e.clientY;
    this.mouse.active = true;
  }

  onMouseDown(e) {
    if (e.button === 0) this.mouse.down = true;
    if (e.button === 2) this.abilityPressed = true;
  }

  onMouseUp(e) {
    if (e.button === 0) this.mouse.down = false;
  }

  onTouchStart(e) {
    this.lastTouchAt = Date.now();
    if (e.target.closest('.btn-char') || e.target.closest('.btn-main') || e.target.tagName === 'BUTTON') return;
    e.preventDefault();
    const touches = e.changedTouches;
    const isLandscape = window.innerWidth > window.innerHeight;

    for (let i = 0; i < touches.length; i++) {
      const t = touches[i];
      const tx = t.clientX;
      const ty = t.clientY;
      const identifier = t.identifier;

      let joy = null;
      if (this.joyL.active && this.joyL.id === identifier) joy = this.joyL;
      else if (this.joyR.active && this.joyR.id === identifier) joy = this.joyR;

      if (!joy) {
        let isLeft = isLandscape ? tx < window.innerWidth * 0.4 : tx < window.innerWidth / 2;
        joy = isLeft ? this.joyL : this.joyR;

        if (!joy.active) {
          joy.id = identifier;
          joy.active = true;
          joy.originX = tx;
          joy.originY = ty;
          joy.dx = 0;
          joy.dy = 0;

          const stick = joy === this.joyL ? this.uiElements.stickL : this.uiElements.stickR;
          const zone = joy === this.joyL ? this.uiElements.zoneL : this.uiElements.zoneR;

          zone.style.left = `${tx - 75}px`;
          zone.style.top = `${ty - 75}px`;
          stick.style.display = 'block';
          stick.style.transform = 'translate(-50%, -50%)';
          
          // Detectar doble toque en joystick izquierdo
          if (joy === this.joyL) {
            const now = Date.now();
            if (now - this.lastLeftTouchTime < this.doubleTapThreshold) {
              // Doble toque detectado - cambiar arma
              this.scrollRequest = 1;
              this.lastLeftTouchTime = 0; // Reset para evitar triple tap
            } else {
              this.lastLeftTouchTime = now;
            }
            this.abilityTriggered = false; // Reset flag de habilidad
          }
        }
      }
    }
  }

  onTouchMove(e) {
    this.lastTouchAt = Date.now();
    if (e.target.tagName === 'BUTTON') return;
    e.preventDefault();
    const touches = e.changedTouches;

    for (let i = 0; i < touches.length; i++) {
      const t = touches[i];
      const tx = t.clientX;
      const ty = t.clientY;
      const identifier = t.identifier;

      let joy = null;
      if (this.joyL.active && this.joyL.id === identifier) joy = this.joyL;
      else if (this.joyR.active && this.joyR.id === identifier) joy = this.joyR;

      if (joy && joy.active) {
        const dx = tx - joy.originX;
        const dy = ty - joy.originY;
        const dist = Math.hypot(dx, dy);
        const max = 50;

        if (dist > max) {
          joy.dx = (dx / dist) * max;
          joy.dy = (dy / dist) * max;
        } else {
          joy.dx = dx;
          joy.dy = dy;
        }

        const stick = joy === this.joyL ? this.uiElements.stickL : this.uiElements.stickR;
        stick.style.transform = `translate(calc(-50% + ${joy.dx}px), calc(-50% + ${joy.dy}px))`;
        
        // Detectar estiramiento máximo en joystick izquierdo para habilidad
        if (joy === this.joyL && !this.abilityTriggered) {
          const actualDist = Math.hypot(joy.dx, joy.dy);
          if (actualDist >= this.abilityThreshold) {
            this.abilityPressed = true;
            this.abilityTriggered = true; // Evitar múltiples activaciones
          }
        }
      }
    }
  }

  onTouchEnd(e) {
    if (e.target.tagName === 'BUTTON') return;
    e.preventDefault();
    const touches = e.changedTouches;

    for (let i = 0; i < touches.length; i++) {
      const identifier = touches[i].identifier;

      if (this.joyL.active && this.joyL.id === identifier) {
        this.joyL.active = false;
        this.joyL.dx = 0;
        this.joyL.dy = 0;
        this.joyL.id = null;
        this.uiElements.stickL.style.display = 'none';
      }
      if (this.joyR.active && this.joyR.id === identifier) {
        this.joyR.active = false;
        this.joyR.dx = 0;
        this.joyR.dy = 0;
        this.joyR.id = null;
        this.uiElements.stickR.style.display = 'none';
      }
    }
  }

  getMovement() {
    let mx = 0, my = 0;
    if (this.joyL.active) {
      const dist = Math.hypot(this.joyL.dx, this.joyL.dy);
      if (dist > 5) {
        mx = this.joyL.dx / dist;
        my = this.joyL.dy / dist;
      }
    } else {
      const touchRecent = (Date.now() - this.lastTouchAt) < 1500;
      if (!touchRecent) {
        mx = (this.keys.right ? 1 : 0) - (this.keys.left ? 1 : 0);
        my = (this.keys.down ? 1 : 0) - (this.keys.up ? 1 : 0);
        const d = Math.hypot(mx, my);
        if (d > 0) { mx /= d; my /= d; }
      }
    }
    return { mx, my };
  }

  getAim(playerX, playerY) {
    let aimDx = 0, aimDy = 0;
    let angle = 0;
    let isAiming = false;

    if (this.joyR.active) {
      const dist = Math.hypot(this.joyR.dx, this.joyR.dy);
      if (dist > 15) {
        angle = Math.atan2(this.joyR.dy, this.joyR.dx);
        aimDx = (this.joyR.dx / dist) * 80;
        aimDy = (this.joyR.dy / dist) * 80;
        isAiming = true;
      }
    } else {
      const touchRecent = (Date.now() - this.lastTouchAt) < 1500;
      if (!touchRecent && this.mouse.active) {
        const dx = this.mouse.x - playerX;
        const dy = this.mouse.y - playerY;
        const dist = Math.hypot(dx, dy);
        if (dist > 5) {
          angle = Math.atan2(dy, dx);
          aimDx = (dx / dist) * 80;
          aimDy = (dy / dist) * 80;
          isAiming = true;
        }
      }
    }

    return { angle, aimDx, aimDy, isAiming };
  }

  isShooting() {
    if (this.joyR.active) {
      const dist = Math.hypot(this.joyR.dx, this.joyR.dy);
      return dist > 15;
    }
    const touchRecent = (Date.now() - this.lastTouchAt) < 1500;
    if (!touchRecent) {
      return this.mouse.down;
    }
    return false;
  }

  consumeAbility() {
    const v = this.abilityPressed;
    this.abilityPressed = false;
    return v;
  }

  consumeMelee() {
    const v = this.meleePressed;
    this.meleePressed = false;
    return v;
  }

  consumePause() {
    const v = this.pausePressed;
    this.pausePressed = false;
    return v;
  }

  consumeSwitchSlot() {
    const v = this.switchSlotRequest;
    this.switchSlotRequest = -1;
    return v;
  }

  consumeScroll() {
    const v = this.scrollRequest;
    this.scrollRequest = 0;
    return v;
  }

  updateTimers() {
    if (this.mouseShootTimer > 0) this.mouseShootTimer--;
    if (this.joyR.shootTimer > 0) this.joyR.shootTimer--;
  }

  reset() {
    this.joyL.active = false; this.joyR.active = false;
    this.joyL.dx = this.joyL.dy = 0; this.joyR.dx = this.joyR.dy = 0;
    this.joyL.id = null; this.joyR.id = null;
    Object.keys(this.keys).forEach(k => this.keys[k] = false);
    this.mouse.down = false;
    this.mouseShootTimer = 0;
    this.abilityPressed = false;
    this.meleePressed = false;
    this.pausePressed = false;
    this.switchSlotRequest = -1;
    this.scrollRequest = 0;
    this.lastLeftTouchTime = 0;
    this.abilityTriggered = false;
  }
}
