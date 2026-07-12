const ENEMIES = {
  maggot: {
    name: 'GUSANO',
    hp: 20,
    spd: 1.6,
    size: 14,
    dmg: 10,
    xp: 15,
    score: 100,
    color: '#f6d48b',
    behavior: 'rush',
    attackStyle: 'none',
    preferredDist: 0,
    description: 'Lento pero persistente.'
  },
  scorpion: {
    name: 'ESCORPIÓN',
    hp: 40,
    spd: 2.0,
    size: 16,
    dmg: 15,
    xp: 20,
    score: 150,
    color: '#42b883',
    behavior: 'rush',
    attackStyle: 'none',
    preferredDist: 0,
    description: 'Rápido y agresivo.'
  },
  bandit: {
    name: 'BANDIDO',
    hp: 30,
    spd: 1.7,
    size: 15,
    dmg: 10,
    xp: 18,
    score: 120,
    color: '#b794f6',
    behavior: 'strafe',
    attackStyle: 'single',
    preferredDist: 200,
    description: 'Dispara y se mueve.'
  },
  eyebot: {
    name: 'DRON',
    hp: 34,
    spd: 1.9,
    size: 14,
    dmg: 10,
    xp: 20,
    score: 150,
    color: '#d6b4ff',
    behavior: 'kite',
    attackStyle: 'burst2',
    preferredDist: 250,
    description: 'Vuela y dispara ráfagas.'
  },
  spike: {
    name: 'PINCHO',
    hp: 28,
    spd: 2.5,
    size: 13,
    dmg: 12,
    xp: 18,
    score: 130,
    color: '#ff8b5e',
    behavior: 'ambush',
    attackStyle: 'none',
    preferredDist: 0,
    description: 'Emboscador veloz.'
  },
  charger: {
    name: 'EMBISTIDOR',
    hp: 46,
    spd: 2.3,
    size: 17,
    dmg: 18,
    xp: 25,
    score: 180,
    color: '#f9b24c',
    behavior: 'ambush',
    attackStyle: 'none',
    preferredDist: 0,
    description: 'Carga con fuerza brutal.'
  },
  tank: {
    name: 'TANQUE',
    hp: 80,
    spd: 1.1,
    size: 21,
    dmg: 15,
    xp: 28,
    score: 200,
    color: '#c7c7c7',
    behavior: 'turret',
    attackStyle: 'spread3',
    preferredDist: 220,
    description: 'Lento pero resistente.'
  },
  elite: {
    name: 'ÉLITE',
    hp: 120,
    spd: 1.8,
    size: 19,
    dmg: 20,
    xp: 50,
    score: 350,
    color: '#ff6b6b',
    behavior: 'flank',
    attackStyle: 'burst3',
    preferredDist: 180,
    description: 'Enemigo de élite. Muy peligroso.'
  }
};

const ENEMY_BEHAVIORS = ['rush', 'kite', 'strafe', 'ambush', 'turret', 'flank'];
const ENEMY_ATTACK_STYLES = ['single', 'burst2', 'burst3', 'spread3', 'spread5', 'snipe', 'delayBurst', 'none'];

const BOSS_FORMS = ['brute', 'core', 'triad', 'shell', 'mask', 'crown', 'behemoth', 'orbiter'];
const BOSS_MOVE_PATTERNS = ['anchor', 'strafing', 'orbit', 'zigzag', 'dash', 'drifter'];
const BOSS_COLOR_PALETTES = [
  ['#ff6b6b', '#ff9f68', '#ffe6a3'],
  ['#8cf5ff', '#66d6ff', '#d2fbff'],
  ['#c88bff', '#e0b7ff', '#f2deff'],
  ['#a5ff6d', '#7de950', '#d4ffb6'],
  ['#ffdf6e', '#ffb84d', '#fff2bc'],
  ['#ff8ab5', '#ff5f96', '#ffd0e3'],
  ['#9be0ff', '#62bcff', '#d6f1ff'],
  ['#d0d0d0', '#9e9e9e', '#f1f1f1']
];

const BOSS_ATTACKS = [
  'fan5', 'fan7', 'ring8', 'ring12', 'ring16',
  'spiralCW', 'spiralCCW', 'doubleSpiral',
  'cross4', 'xCross4', 'sniper3', 'sniper5',
  'waveLeftRight', 'waveRightLeft', 'shotgun9',
  'burstLine', 'orbitBurst', 'pulseNova', 'mineDrop', 'dashSpray'
];
