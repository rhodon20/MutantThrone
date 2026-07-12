const MUTATIONS = [
  {
    name: 'SANGRE CALIENTE',
    desc: '+20 vida máxima, curación parcial',
    category: 'defense',
    apply: (player) => { player.maxHp += 20; player.hp = Math.min(player.maxHp, player.hp + 20); }
  },
  {
    name: 'GATILLO RÁPIDO',
    desc: '-12% recarga acumulativa',
    category: 'offense',
    apply: (player) => { player.__reloadMul = Math.max(0.35, (player.__reloadMul || 1) * 0.88); }
  },
  {
    name: 'MUNICIÓN MUTANTE',
    desc: '+35 bala, +10 shell, +10 energía',
    category: 'utility',
    apply: (player) => { player.ammo.bullet += 35; player.ammo.shell += 10; player.ammo.energy += 10; }
  },
  {
    name: 'PIEL GRUESA',
    desc: 'Daño recibido -10%',
    category: 'defense',
    apply: (player) => { player.damageReduction = Math.min(0.65, (player.damageReduction || 0) + 0.10); }
  },
  {
    name: 'CARGA TÓXICA',
    desc: 'Plasma +20% daño',
    category: 'offense',
    apply: (player) => { player.plasmaBonus = (player.plasmaBonus || 1) * 1.2; }
  },
  {
    name: 'INSTINTO CAZADOR',
    desc: '+10% velocidad',
    category: 'utility',
    apply: (player) => { player.speed *= 1.10; }
  },
  {
    name: 'PULSO CRÍTICO',
    desc: '+8% probabilidad crítico',
    category: 'offense',
    apply: (player) => { player.critChance = Math.min(0.65, (player.critChance || 0) + 0.08); }
  },
  {
    name: 'TRAZA PENETRANTE',
    desc: '+12% proyectil perforante',
    category: 'offense',
    apply: (player) => { player.pierceChance = Math.min(0.75, (player.pierceChance || 0) + 0.12); }
  },
  {
    name: 'ECO BALÍSTICO',
    desc: '+7% disparo extra',
    category: 'offense',
    apply: (player) => { player.extraProjectileChance = Math.min(0.5, (player.extraProjectileChance || 0) + 0.07); }
  },
  {
    name: 'RECICLAJE',
    desc: '+8% no gastar munición',
    category: 'utility',
    apply: (player) => { player.ammoSaveChance = Math.min(0.45, (player.ammoSaveChance || 0) + 0.08); }
  },
  {
    name: 'VAMPIRISMO',
    desc: '2% robo de vida por impacto',
    category: 'offense',
    apply: (player) => { player.lifeSteal = Math.min(0.18, (player.lifeSteal || 0) + 0.02); }
  },
  {
    name: 'NÚCLEO DENSO',
    desc: '+12% daño global',
    category: 'offense',
    apply: (player) => { player.damageMult = (player.damageMult || 1) * 1.12; }
  },
  {
    name: 'BOTAS REACTIVAS',
    desc: '+6% velocidad y +3% esquiva',
    category: 'utility',
    apply: (player) => { player.speed *= 1.06; player.dodgeChance = Math.min(0.6, (player.dodgeChance || 0) + 0.03); }
  },
  {
    name: 'ARMADURA DE PLOMO',
    desc: '+30 vida máxima, -6% velocidad',
    category: 'defense',
    apply: (player) => { player.maxHp += 30; player.hp += 20; player.speed *= 0.94; }
  },
  {
    name: 'IMPULSO ENERGÉTICO',
    desc: 'Láser/plasma +15% velocidad bala',
    category: 'offense',
    apply: (player) => { player.energySpeedMult = (player.energySpeedMult || 1) * 1.15; }
  },
  {
    name: 'EXPANSIÓN',
    desc: '+8% tamaño de proyectil',
    category: 'offense',
    apply: (player) => { player.bulletSizeMult = Math.min(2.2, (player.bulletSizeMult || 1) * 1.08); }
  },
  {
    name: 'ENFOQUE',
    desc: '-6% dispersión de armas',
    category: 'offense',
    apply: (player) => { player.spreadMult = Math.max(0.45, (player.spreadMult || 1) * 0.94); }
  },
  {
    name: 'REFLEJOS',
    desc: '+5% esquiva',
    category: 'defense',
    apply: (player) => { player.dodgeChance = Math.min(0.6, (player.dodgeChance || 0) + 0.05); }
  },
  {
    name: 'FURIA MUTANTE',
    desc: '+20% daño pero -15% vida',
    category: 'risky',
    apply: (player) => {
      player.damageMult = (player.damageMult || 1) * 1.20;
      player.maxHp = Math.max(20, Math.floor(player.maxHp * 0.85));
      player.hp = Math.min(player.hp, player.maxHp);
    }
  },
  {
    name: 'REGRESIÓN',
    desc: 'Regeneración lenta de vida',
    category: 'defense',
    apply: (player) => { player.regenRate = (player.regenRate || 0) + 0.5; }
  }
];

const MUTATION_CATEGORIES = {
  offense: { name: 'OFENSIVA', color: '#ff4444' },
  defense: { name: 'DEFENSA', color: '#42b883' },
  utility: { name: 'UTILIDAD', color: '#8cf5ff' },
  risky: { name: 'RIESGO', color: '#ff9900' }
};
