const BIOMES = [
  {
    name: 'WASTELAND',
    bg: '#16100c',
    grid: 'rgba(60,35,20,0.25)',
    bgElementColors: { c1: '#3a2a1a', c2: '#2a1a0a' },
    ambientColor: '#ff9900',
    weights: { maggot: 0.30, scorpion: 0.20, bandit: 0.25, spike: 0.15, eyebot: 0.10 },
    description: 'Desierto radiactivo.'
  },
  {
    name: 'CHATARRA',
    bg: '#12151a',
    grid: 'rgba(40,55,70,0.30)',
    bgElementColors: { c1: '#4a5566', c2: '#333d4a' },
    ambientColor: '#8cf5ff',
    weights: { maggot: 0.10, bandit: 0.25, tank: 0.30, eyebot: 0.25, charger: 0.10 },
    description: 'Chatarrería abandonada.'
  },
  {
    name: 'TÓXICO',
    bg: '#06130a',
    grid: 'rgba(0,50,15,0.35)',
    bgElementColors: { c1: '#1a4a2a', c2: '#0a3a1a' },
    ambientColor: '#42b883',
    weights: { maggot: 0.15, spike: 0.30, charger: 0.25, eyebot: 0.18, scorpion: 0.12 },
    description: 'Pantano venenoso.'
  },
  {
    name: 'CRISTAL',
    bg: '#10071e',
    grid: 'rgba(50,10,70,0.30)',
    bgElementColors: { c1: '#6a3a9a', c2: '#4a2a7a' },
    ambientColor: '#b794f6',
    weights: { eyebot: 0.30, scorpion: 0.15, bandit: 0.20, tank: 0.20, charger: 0.15 },
    description: 'Cuevas de cristal.'
  },
  {
    name: 'HELADO',
    bg: '#0a1520',
    grid: 'rgba(30,60,80,0.25)',
    bgElementColors: { c1: '#5a8aaa', c2: '#3a6a8a' },
    ambientColor: '#9be0ff',
    weights: { maggot: 0.10, tank: 0.25, charger: 0.20, eyebot: 0.25, elite: 0.20 },
    description: 'Ruinas congeladas.'
  },
  {
    name: 'NÚCLEO',
    bg: '#1a0505',
    grid: 'rgba(70,10,10,0.35)',
    bgElementColors: { c1: '#6a2020', c2: '#4a1010' },
    ambientColor: '#ff4444',
    weights: { tank: 0.15, eyebot: 0.20, charger: 0.15, elite: 0.30, spike: 0.20 },
    description: 'Central nuclear.'
  }
];
