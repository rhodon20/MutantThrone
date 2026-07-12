const WEAPONS = {
  revolver: {
    name: 'REVOLVER',
    type: 'bullet',
    dmg: 14,
    rate: 0.4,
    speed: 13,
    spread: 0.04,
    count: 1,
    auto: false,
    cost: 1,
    size: 5,
    rarity: 'common',
    description: 'Arma básica fiable.'
  },
  shotgun: {
    name: 'ESCOPETA',
    type: 'shell',
    dmg: 10,
    rate: 1.1,
    speed: 10,
    spread: 0.25,
    count: 8,
    auto: false,
    cost: 2,
    size: 5,
    rarity: 'common',
    description: 'Devastadora a corta distancia.'
  },
  machine: {
    name: 'AMETRALLADORA',
    type: 'bullet',
    dmg: 8,
    rate: 0.1,
    speed: 15,
    spread: 0.12,
    count: 1,
    auto: true,
    cost: 1,
    size: 5,
    rarity: 'common',
    description: 'Cadencia alta, dispersión media.'
  },
  laser: {
    name: 'RIFLE LASER',
    type: 'energy',
    dmg: 22,
    rate: 0.18,
    speed: 17,
    spread: 0.03,
    count: 1,
    auto: true,
    cost: 1,
    size: 7,
    rarity: 'rare',
    description: 'Preciso y perforante.'
  },
  plasma: {
    name: 'CAÑON PLASMA',
    type: 'energy',
    dmg: 45,
    rate: 0.6,
    speed: 7,
    spread: 0,
    count: 1,
    auto: true,
    cost: 2,
    size: 12,
    rarity: 'rare',
    description: 'Lento pero devastador.'
  },
  grenade: {
    name: 'LANZAGRANADAS',
    type: 'explosive',
    dmg: 35,
    rate: 0.9,
    speed: 8,
    spread: 0.02,
    count: 1,
    auto: false,
    cost: 3,
    size: 8,
    rarity: 'rare',
    description: 'Explosión en área.',
    explosive: true,
    explosionRadius: 60
  },
  minigun: {
    name: 'MINIGUN',
    type: 'bullet',
    dmg: 6,
    rate: 0.06,
    speed: 16,
    spread: 0.15,
    count: 1,
    auto: true,
    cost: 1,
    size: 4,
    rarity: 'epic',
    description: 'Cadencia extrema.'
  },
  railgun: {
    name: 'RAILGUN',
    type: 'energy',
    dmg: 80,
    rate: 1.2,
    speed: 25,
    spread: 0,
    count: 1,
    auto: false,
    cost: 4,
    size: 6,
    rarity: 'epic',
    description: 'Perfora todo en línea.',
    pierce: 10
  }
};

const WEAPON_COLORS = {
  bullet: '#fff7a5',
  shell: '#ffcc66',
  energy: '#8cf5ff',
  explosive: '#ff8844'
};

const WEAPON_RARITY_COLORS = {
  common: '#c9aa7e',
  rare: '#42b883',
  epic: '#b794f6',
  legendary: '#f6d48b'
};
