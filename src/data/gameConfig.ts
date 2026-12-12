import type {
  AchievementDef,
  BiomeConfig,
  Difficulty,
  DifficultySpec,
  ObstacleSpec,
  PaintColor,
  PowerUpKind,
  PowerUpSpec,
} from '../types/game';

export const IMG_FILES = {
  road: '/road.jpg',
  player: '/player_car.png',
  ob1: '/obstacle1.png',
  ob2: '/obstacle2.png',
  ob3: '/obstacle3.png',
  ob4: '/obstacle4.png',
  ob5: '/obstacle5.png',
  ob6: '/obstacle6.png',
  ob7: '/obstacle7.png',
  ob8: '/obstacle8.png',
  coin: '/coin.gif',
  logo: '/game-logo.png',
} as const;

export const SND_FILES = {
  engine: '/carsound.mp3',
  hit: '/carhit.mp3',
  collect: '/collect.wav',
  opening: '/opening.wav',
} as const;

export const OBSTACLE_SPECS: ObstacleSpec[] = [
  { key: 'ob1', src: IMG_FILES.ob1, name: 'Crimson Coupe', wScale: 0.132 },
  { key: 'ob2', src: IMG_FILES.ob2, name: 'Cobalt GT', wScale: 0.130 },
  { key: 'ob3', src: IMG_FILES.ob3, name: 'Emerald Tuner', wScale: 0.132 },
  { key: 'ob4', src: IMG_FILES.ob4, name: 'Titanium Sedan', wScale: 0.132 },
  { key: 'ob5', src: IMG_FILES.ob5, name: 'City Taxi', wScale: 0.134 },
  { key: 'ob6', src: IMG_FILES.ob6, name: 'Highway Patrol', wScale: 0.132 },
  { key: 'ob7', src: IMG_FILES.ob7, name: 'Violet Roadster', wScale: 0.136 },
  { key: 'ob8', src: IMG_FILES.ob8, name: 'Charcoal SUV', wScale: 0.146 },
];

export const DIFFICULTY_CONFIG: Record<Difficulty, DifficultySpec> = {
  easy: { label: 'Easy', speed: 0.84, gap: 1.24, dbl: 0.55 },
  normal: { label: 'Normal', speed: 1.0, gap: 1.0, dbl: 1.0 },
  hard: { label: 'Hard', speed: 1.16, gap: 0.88, dbl: 1.45 },
};

export const PAINT_COLORS: PaintColor[] = [
  { name: 'Sunburst', hue: 0, css: '#ff9f1c' },
  { name: 'Crimson', hue: -32, css: '#ff3b3b' },
  { name: 'Lime', hue: 85, css: '#7dff3b' },
  { name: 'Ocean', hue: 185, css: '#2b8cff' },
  { name: 'Violet', hue: 245, css: '#9b5cff' },
  { name: 'Magenta', hue: 292, css: '#ff4fd8' },
  { name: 'Stealth', hue: 0, gray: true, css: '#cbd5e1' },
];

export const POWER_UPS: Record<PowerUpKind, PowerUpSpec> = {
  shield: { icon: '🛡️', color: '#4fd8ff', name: 'Shield', desc: 'Absorbs one collision', dur: 0 },
  magnet: { icon: '🧲', color: '#ff5fa8', name: 'Magnet', desc: 'Pulls nearby coins toward you', dur: 9 },
  nitro: { icon: '🚀', color: '#ff7a1a', name: 'Nitro', desc: 'Hyper speed and smash traffic', dur: 5 },
  double: { icon: '✖2', color: '#ffd54a', name: 'Double', desc: 'Doubles coin point value', dur: 12 },
  slow: { icon: '⏳', color: '#b07bff', name: 'Slow-Mo', desc: 'Slows traffic speed', dur: 7 },
};

export const ACHIEVEMENTS: AchievementDef[] = [
  { id: 'first', icon: '🪙', name: 'First Coin', desc: 'Collect your first coin' },
  { id: 'c10', icon: '💰', name: 'Coin Hunter', desc: 'Collect 10 coins in one race' },
  { id: 'c30', icon: '🤑', name: 'Treasure Trove', desc: 'Collect 30 coins in one race' },
  { id: 's100', icon: '⭐', name: 'Rising Star', desc: 'Score 100 points in one race' },
  { id: 's300', icon: '🏆', name: 'Road Legend', desc: 'Score 300 points in one race' },
  { id: 'd1000', icon: '🛣️', name: 'Long Hauler', desc: 'Drive 1,000 m in one race' },
  { id: 'lvl5', icon: '🚀', name: 'Speed Demon', desc: 'Reach Level 5' },
  { id: 'smash5', icon: '💥', name: 'Wrecking Ball', desc: 'Smash 5 cars with Nitro or Shield' },
  { id: 'allpu', icon: '🎁', name: 'Collector', desc: 'Pick up every power-up type' },
  { id: 'rain', icon: '🌧️', name: 'Rain Rider', desc: 'Survive a rainstorm' },
];

export const BIOMES: BiomeConfig[] = [
  {
    name: 'Sunburst Canyon',
    kind: 'canyon',
    ground: [222, 178, 122],
    shoulder: [189, 140, 86],
    asphalt: [44, 48, 58],
    curbA: [224, 64, 52],
    curbB: [244, 244, 246],
    accent: [217, 119, 6],
    foliage: [64, 145, 76],
    rock: [148, 96, 62],
  },
  {
    name: 'Pacific Bridge',
    kind: 'coast',
    ground: [18, 114, 148],
    shoulder: [130, 144, 162],
    asphalt: [50, 56, 68],
    curbA: [56, 189, 248],
    curbB: [241, 245, 249],
    accent: [14, 165, 233],
    foliage: [34, 168, 98],
    rock: [100, 116, 139],
  },
  {
    name: 'Alpine Pass',
    kind: 'alpine',
    ground: [56, 108, 68],
    shoulder: [122, 118, 106],
    asphalt: [42, 46, 54],
    curbA: [239, 68, 68],
    curbB: [248, 250, 252],
    accent: [16, 185, 129],
    foliage: [28, 92, 54],
    rock: [110, 118, 128],
  },
  {
    name: 'Midnight Metro',
    kind: 'metro',
    ground: [17, 23, 38],
    shoulder: [38, 46, 66],
    asphalt: [28, 32, 44],
    curbA: [245, 158, 11],
    curbB: [56, 189, 248],
    accent: [250, 204, 21],
    foliage: [30, 41, 59],
    rock: [51, 65, 85],
  },
];

export const ROAD_HALF = 0.36;
export const LANES = [-0.27, -0.09, 0.09, 0.27] as const;
export const STEER_LIMIT = 0.27;
export const PLAYER_W_SCALE = 0.135;
