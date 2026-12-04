import {
  BossKind,
  EnemyKind,
  EnemySpawn,
  Platform,
  StageConfig,
  StagePalette,
} from './types';

export const PLAYFIELD_WIDTH = 800;
export const PLAYFIELD_HEIGHT = 600;
export const WALL_THICKNESS = 22;
export const FLOOR_Y = 560;

const STAGE_PALETTES: StagePalette[] = [
  // 0: Courtyard Midnight Blue
  {
    skyTop: '#081126',
    skyBottom: '#16294d',
    brickMain: '#475b7c',
    brickDark: '#233149',
    brickLight: '#6b83a8',
    snowCap: '#f4f9ff',
    snowShadow: '#b6d5f2',
    accentGlow: '#38bdf8',
  },
  // 1: Amethyst Lantern Keep
  {
    skyTop: '#130d26',
    skyBottom: '#291f4a',
    brickMain: '#5d4d7a',
    brickDark: '#33274a',
    brickLight: '#8271a3',
    snowCap: '#f5f8ff',
    snowShadow: '#c7cde8',
    accentGlow: '#fbbf24',
  },
  // 2: Cyan Crystal Spire
  {
    skyTop: '#061826',
    skyBottom: '#0f364c',
    brickMain: '#346d85',
    brickDark: '#194052',
    brickLight: '#5897b0',
    snowCap: '#f0feff',
    snowShadow: '#a6ecf5',
    accentGlow: '#22d3ee',
  },
  // 3: Crimson Obsidian Cellar
  {
    skyTop: '#1f0b15',
    skyBottom: '#3c1627',
    brickMain: '#6e3a4a',
    brickDark: '#411c28',
    brickLight: '#945367',
    snowCap: '#fff4f6',
    snowShadow: '#f9c7d0',
    accentGlow: '#fb7185',
  },
  // 4: Teal Observatory
  {
    skyTop: '#081621',
    skyBottom: '#143645',
    brickMain: '#366877',
    brickDark: '#1a3944',
    brickLight: '#528d9e',
    snowCap: '#f2fdfa',
    snowShadow: '#9eece0',
    accentGlow: '#2dd4bf',
  },
  // 5: Ember Foundry
  {
    skyTop: '#190e09',
    skyBottom: '#361e14',
    brickMain: '#764938',
    brickDark: '#44261b',
    brickLight: '#9b644f',
    snowCap: '#fff9f2',
    snowShadow: '#fbd3ad',
    accentGlow: '#fb923c',
  },
  // 6: Emerald Aurora Bridge
  {
    skyTop: '#091926',
    skyBottom: '#163640',
    brickMain: '#336b63',
    brickDark: '#193e39',
    brickLight: '#4e948a',
    snowCap: '#effdf7',
    snowShadow: '#a8eed1',
    accentGlow: '#34d399',
  },
  // 7: Royal Wyrm Sanctum
  {
    skyTop: '#0a1224',
    skyBottom: '#1c244d',
    brickMain: '#4c596e',
    brickDark: '#1e283b',
    brickLight: '#6e7e96',
    snowCap: '#f2f9ff',
    snowShadow: '#b9e0fa',
    accentGlow: '#a78bfa',
  },
  // 8: Golden Amber Belfry
  {
    skyTop: '#171206',
    skyBottom: '#332810',
    brickMain: '#705b36',
    brickDark: '#403219',
    brickLight: '#967c4c',
    snowCap: '#fffdf2',
    snowShadow: '#fde68a',
    accentGlow: '#facc15',
  },
  // 9: Cobalt Glacier Vault
  {
    skyTop: '#071029',
    skyBottom: '#11255e',
    brickMain: '#395591',
    brickDark: '#1c2d54',
    brickLight: '#5a7abf',
    snowCap: '#f2f7ff',
    snowShadow: '#bfdbfe',
    accentGlow: '#60a5fa',
  },
  // 10: Rose Frost Gallery
  {
    skyTop: '#1c0c1f',
    skyBottom: '#3b1840',
    brickMain: '#6e3f73',
    brickDark: '#3f2042',
    brickLight: '#965c9c',
    snowCap: '#fdf4ff',
    snowShadow: '#f5d0fe',
    accentGlow: '#e879f9',
  },
  // 11: Jade Pagoda Bastion
  {
    skyTop: '#081a14',
    skyBottom: '#12382b',
    brickMain: '#376b56',
    brickDark: '#1b3d2f',
    brickLight: '#52947a',
    snowCap: '#f0fdf7',
    snowShadow: '#a7f3d0',
    accentGlow: '#4ade80',
  },
  // 12: Twilight Plum Keep
  {
    skyTop: '#120d21',
    skyBottom: '#2a1a42',
    brickMain: '#5b4475',
    brickDark: '#302242',
    brickLight: '#7c629c',
    snowCap: '#f8f5ff',
    snowShadow: '#ddd6fe',
    accentGlow: '#c084fc',
  },
  // 13: Copper Citadel
  {
    skyTop: '#1a0f0c',
    skyBottom: '#382019',
    brickMain: '#784d40',
    brickDark: '#452820',
    brickLight: '#a16c5c',
    snowCap: '#fff7f4',
    snowShadow: '#fed7aa',
    accentGlow: '#f97316',
  },
  // 14: Silver Moonkeep
  {
    skyTop: '#0c131d',
    skyBottom: '#1f2b3d',
    brickMain: '#526075',
    brickDark: '#2b3545',
    brickLight: '#7888a1',
    snowCap: '#f8fafc',
    snowShadow: '#cbd5e1',
    accentGlow: '#93c5fd',
  },
  // 15: Abyssal Sapphire Spire
  {
    skyTop: '#060c1f',
    skyBottom: '#111d42',
    brickMain: '#3b4978',
    brickDark: '#1c2442',
    brickLight: '#5a6ca6',
    snowCap: '#f1f6ff',
    snowShadow: '#c7d2fe',
    accentGlow: '#818cf8',
  },
];

const FLOOR_PLAT: Platform = {
  x: 0,
  y: FLOOR_Y,
  w: PLAYFIELD_WIDTH,
  h: 40,
  isFloor: true,
};

interface ChapterTheme {
  name: string;
  bossKind: BossKind;
  bossName: string;
}

const BASE_CHAPTERS: ChapterTheme[] = [
  { name: 'Castle Courtyard', bossKind: 'king_scorch', bossName: 'King Scorch' },
  { name: 'Lantern Keep', bossKind: 'frost_warden', bossName: 'Frost Warden' },
  { name: 'Crystal Spire', bossKind: 'storm_lich', bossName: 'Storm Lich' },
  { name: 'Clockwork Belfry', bossKind: 'baron_magma', bossName: 'Baron Magma' },
  { name: 'Obsidian Cellar', bossKind: 'crimson_wyrm', bossName: 'Crimson Wyrm' },
  { name: 'Frostbite Foundry', bossKind: 'king_scorch', bossName: 'Inferno Lord' },
  { name: 'Aurora Bridge', bossKind: 'emperor_blizzor', bossName: 'Frost Regent' },
  { name: 'Starlight Dome', bossKind: 'storm_lich', bossName: 'Astral Lich' },
  { name: 'Glacial Gauntlet', bossKind: 'crimson_wyrm', bossName: 'Dread Wyrm' },
  { name: 'Frost Wyrm Sanctum', bossKind: 'emperor_blizzor', bossName: 'Emperor Blizzor' },
];

const REALM_TIERS = [
  { prefix: '', suffix: '' },
  { prefix: 'Upper ', suffix: ' II' },
  { prefix: 'Skyward ', suffix: ' III' },
  { prefix: 'Celestial ', suffix: ' IV' },
  { prefix: 'Imperial ', suffix: ' V' },
];

function getChapterForIndex(chapterIdx: number): ChapterTheme {
  const base = BASE_CHAPTERS[chapterIdx % BASE_CHAPTERS.length];
  const tierIdx = Math.min(REALM_TIERS.length - 1, Math.floor(chapterIdx / BASE_CHAPTERS.length));
  const tier = REALM_TIERS[tierIdx];
  const isFinal = chapterIdx === 49;
  return {
    name: `${tier.prefix}${base.name}`,
    bossKind: isFinal ? 'emperor_blizzor' : base.bossKind,
    bossName: isFinal ? 'Grand Emperor Blizzor' : `${base.bossName}${tier.suffix}`,
  };
}

function getStagePalette(stageIdx: number): StagePalette {
  const count = STAGE_PALETTES.length;
  // Coprime stride (5) + slow rotation guarantees adjacent stages never share a palette
  const idx = (stageIdx * 5 + Math.floor(stageIdx / count)) % count;
  return STAGE_PALETTES[idx];
}

interface ArenaTemplate {
  platforms: Platform[];
  playerSpawn: { x: number; y: number };
  slots: Array<{ x: number; y: number; dir: 1 | -1 }>;
}

// Deterministic fast PRNG for per-stage layout architecture
function createSeededRng(seed: number): () => number {
  let state = (seed ^ 0x9e3779b9) >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randInt(rng: () => number, min: number, max: number): number {
  return Math.floor(rng() * (max - min + 1)) + min;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function snapEven(v: number): number {
  return Math.round(v / 2) * 2;
}

// Hand-crafted iconic Floors 1-9 (each distinct in silhouette & play flow)
const REAL_ARCADE_LAYOUTS: ArenaTemplate[] = [
  // FLOOR 1: Classic Snow Bros Stage 1
  {
    platforms: [
      FLOOR_PLAT,
      { x: 22, y: 472, w: 250, h: 16 },
      { x: 528, y: 472, w: 250, h: 16 },
      { x: 185, y: 384, w: 430, h: 16 },
      { x: 22, y: 296, w: 220, h: 16 },
      { x: 558, y: 296, w: 220, h: 16 },
      { x: 165, y: 208, w: 470, h: 16 },
      { x: 280, y: 126, w: 240, h: 16 },
    ],
    playerSpawn: { x: 400, y: FLOOR_Y },
    slots: [
      { x: 135, y: 472, dir: 1 },
      { x: 665, y: 472, dir: -1 },
      { x: 380, y: 384, dir: 1 },
      { x: 400, y: 208, dir: -1 },
      { x: 120, y: 296, dir: 1 },
      { x: 680, y: 296, dir: -1 },
      { x: 400, y: 126, dir: 1 },
    ],
  },
  // FLOOR 2: Central Stone Pillar Split + Staggered Side Steps
  {
    platforms: [
      FLOOR_PLAT,
      { x: 386, y: 296, w: 28, h: 176, isWall: true },
      { x: 60, y: 472, w: 260, h: 16 },
      { x: 480, y: 472, w: 260, h: 16 },
      { x: 22, y: 384, w: 220, h: 16 },
      { x: 558, y: 384, w: 220, h: 16 },
      { x: 145, y: 296, w: 510, h: 16 },
      { x: 22, y: 210, w: 210, h: 16 },
      { x: 568, y: 210, w: 210, h: 16 },
      { x: 260, y: 128, w: 280, h: 16 },
    ],
    playerSpawn: { x: 180, y: FLOOR_Y },
    slots: [
      { x: 620, y: FLOOR_Y, dir: -1 },
      { x: 180, y: 472, dir: 1 },
      { x: 620, y: 472, dir: -1 },
      { x: 120, y: 384, dir: 1 },
      { x: 680, y: 384, dir: -1 },
      { x: 260, y: 296, dir: 1 },
      { x: 540, y: 296, dir: -1 },
      { x: 120, y: 210, dir: 1 },
      { x: 680, y: 210, dir: -1 },
      { x: 400, y: 128, dir: 1 },
    ],
  },
  // FLOOR 3: Double Center Platforms & Outer Ledges
  {
    platforms: [
      FLOOR_PLAT,
      { x: 22, y: 472, w: 220, h: 16 },
      { x: 558, y: 472, w: 220, h: 16 },
      { x: 260, y: 404, w: 280, h: 16 },
      { x: 50, y: 320, w: 200, h: 16 },
      { x: 550, y: 320, w: 200, h: 16 },
      { x: 230, y: 236, w: 340, h: 16 },
      { x: 80, y: 150, w: 200, h: 16 },
      { x: 520, y: 150, w: 200, h: 16 },
    ],
    playerSpawn: { x: 400, y: FLOOR_Y },
    slots: [
      { x: 120, y: 472, dir: 1 },
      { x: 680, y: 472, dir: -1 },
      { x: 400, y: 404, dir: 1 },
      { x: 140, y: 320, dir: 1 },
      { x: 660, y: 320, dir: -1 },
      { x: 330, y: 236, dir: 1 },
      { x: 470, y: 236, dir: -1 },
      { x: 170, y: 150, dir: 1 },
      { x: 630, y: 150, dir: -1 },
      { x: 140, y: FLOOR_Y, dir: 1 },
    ],
  },
  // FLOOR 4: Stepped Twin Towers & Central Drop Shaft
  {
    platforms: [
      FLOOR_PLAT,
      { x: 22, y: 472, w: 270, h: 16 },
      { x: 508, y: 472, w: 270, h: 16 },
      { x: 110, y: 384, w: 220, h: 16 },
      { x: 470, y: 384, w: 220, h: 16 },
      { x: 22, y: 296, w: 250, h: 16 },
      { x: 528, y: 296, w: 250, h: 16 },
      { x: 200, y: 210, w: 400, h: 16 },
      { x: 300, y: 126, w: 200, h: 16 },
    ],
    playerSpawn: { x: 400, y: FLOOR_Y },
    slots: [
      { x: 140, y: 472, dir: 1 },
      { x: 660, y: 472, dir: -1 },
      { x: 210, y: 384, dir: 1 },
      { x: 590, y: 384, dir: -1 },
      { x: 120, y: 296, dir: 1 },
      { x: 680, y: 296, dir: -1 },
      { x: 310, y: 210, dir: 1 },
      { x: 490, y: 210, dir: -1 },
      { x: 400, y: 126, dir: -1 },
      { x: 120, y: FLOOR_Y, dir: 1 },
    ],
  },
  // FLOOR 5: Wide Middle Bridges + Side Alcoves
  {
    platforms: [
      FLOOR_PLAT,
      { x: 160, y: 472, w: 480, h: 16 },
      { x: 22, y: 384, w: 200, h: 16 },
      { x: 578, y: 384, w: 200, h: 16 },
      { x: 240, y: 302, w: 320, h: 16 },
      { x: 65, y: 218, w: 220, h: 16 },
      { x: 515, y: 218, w: 220, h: 16 },
      { x: 280, y: 134, w: 240, h: 16 },
    ],
    playerSpawn: { x: 100, y: FLOOR_Y },
    slots: [
      { x: 650, y: FLOOR_Y, dir: -1 },
      { x: 240, y: 472, dir: 1 },
      { x: 560, y: 472, dir: -1 },
      { x: 110, y: 384, dir: 1 },
      { x: 690, y: 384, dir: -1 },
      { x: 400, y: 302, dir: 1 },
      { x: 165, y: 218, dir: 1 },
      { x: 635, y: 218, dir: -1 },
      { x: 400, y: 134, dir: -1 },
      { x: 400, y: 472, dir: 1 },
    ],
  },
  // FLOOR 6: Upper Twin-Wall Castle Chamber
  {
    platforms: [
      FLOOR_PLAT,
      { x: 196, y: 208, w: 22, h: 176, isWall: true },
      { x: 582, y: 208, w: 22, h: 176, isWall: true },
      { x: 60, y: 472, w: 260, h: 16 },
      { x: 480, y: 472, w: 260, h: 16 },
      { x: 240, y: 384, w: 320, h: 16 },
      { x: 22, y: 296, w: 174, h: 16 },
      { x: 270, y: 296, w: 260, h: 16 },
      { x: 604, y: 296, w: 174, h: 16 },
      { x: 120, y: 208, w: 560, h: 16 },
      { x: 280, y: 126, w: 240, h: 16 },
    ],
    playerSpawn: { x: 400, y: FLOOR_Y },
    slots: [
      { x: 160, y: 472, dir: 1 },
      { x: 640, y: 472, dir: -1 },
      { x: 330, y: 384, dir: 1 },
      { x: 470, y: 384, dir: -1 },
      { x: 100, y: 296, dir: 1 },
      { x: 700, y: 296, dir: -1 },
      { x: 400, y: 296, dir: 1 },
      { x: 280, y: 208, dir: 1 },
      { x: 520, y: 208, dir: -1 },
      { x: 400, y: 126, dir: -1 },
    ],
  },
  // FLOOR 7: Four-Tier Diagonal Cascade
  {
    platforms: [
      FLOOR_PLAT,
      { x: 220, y: 472, w: 360, h: 16 },
      { x: 50, y: 384, w: 230, h: 16 },
      { x: 520, y: 384, w: 230, h: 16 },
      { x: 240, y: 296, w: 320, h: 16 },
      { x: 40, y: 210, w: 210, h: 16 },
      { x: 550, y: 210, w: 210, h: 16 },
      { x: 190, y: 128, w: 420, h: 16 },
    ],
    playerSpawn: { x: 400, y: 472 },
    slots: [
      { x: 120, y: FLOOR_Y, dir: 1 },
      { x: 680, y: FLOOR_Y, dir: -1 },
      { x: 160, y: 384, dir: 1 },
      { x: 640, y: 384, dir: -1 },
      { x: 340, y: 296, dir: 1 },
      { x: 460, y: 296, dir: -1 },
      { x: 130, y: 210, dir: 1 },
      { x: 670, y: 210, dir: -1 },
      { x: 300, y: 128, dir: 1 },
      { x: 500, y: 128, dir: -1 },
    ],
  },
  // FLOOR 8: Cross-Bridge Keep + Bounce Divider
  {
    platforms: [
      FLOOR_PLAT,
      { x: 388, y: 128, w: 24, h: 120, isWall: true },
      { x: 80, y: 472, w: 190, h: 16 },
      { x: 320, y: 472, w: 160, h: 16 },
      { x: 530, y: 472, w: 190, h: 16 },
      { x: 22, y: 384, w: 260, h: 16 },
      { x: 518, y: 384, w: 260, h: 16 },
      { x: 200, y: 296, w: 400, h: 16 },
      { x: 50, y: 210, w: 210, h: 16 },
      { x: 540, y: 210, w: 210, h: 16 },
      { x: 230, y: 128, w: 340, h: 16 },
    ],
    playerSpawn: { x: 400, y: FLOOR_Y },
    slots: [
      { x: 170, y: 472, dir: 1 },
      { x: 630, y: 472, dir: -1 },
      { x: 140, y: 384, dir: 1 },
      { x: 660, y: 384, dir: -1 },
      { x: 300, y: 296, dir: 1 },
      { x: 500, y: 296, dir: -1 },
      { x: 150, y: 210, dir: 1 },
      { x: 650, y: 210, dir: -1 },
      { x: 310, y: 128, dir: 1 },
      { x: 490, y: 128, dir: -1 },
    ],
  },
  // FLOOR 9: Twin Fortress Gates
  {
    platforms: [
      FLOOR_PLAT,
      { x: 226, y: 384, w: 24, h: 104, isWall: true },
      { x: 550, y: 384, w: 24, h: 104, isWall: true },
      { x: 22, y: 472, w: 204, h: 16 },
      { x: 300, y: 472, w: 200, h: 16 },
      { x: 574, y: 472, w: 204, h: 16 },
      { x: 130, y: 384, w: 540, h: 16 },
      { x: 22, y: 296, w: 220, h: 16 },
      { x: 558, y: 296, w: 220, h: 16 },
      { x: 220, y: 210, w: 360, h: 16 },
      { x: 300, y: 128, w: 200, h: 16 },
    ],
    playerSpawn: { x: 400, y: FLOOR_Y },
    slots: [
      { x: 120, y: 472, dir: 1 },
      { x: 680, y: 472, dir: -1 },
      { x: 400, y: 472, dir: 1 },
      { x: 320, y: 384, dir: 1 },
      { x: 480, y: 384, dir: -1 },
      { x: 130, y: 296, dir: 1 },
      { x: 670, y: 296, dir: -1 },
      { x: 310, y: 210, dir: 1 },
      { x: 490, y: 210, dir: -1 },
      { x: 400, y: 128, dir: -1 },
    ],
  },
];

// Build safe enemy spawn slots directly from a stage's generated platforms & playerSpawn
function deriveSlotsFromPlatforms(
  platforms: Platform[],
  playerSpawn: { x: number; y: number },
  rng: () => number
): Array<{ x: number; y: number; dir: 1 | -1 }> {
  const walls = platforms.filter((p) => p.isWall);
  const ledges = platforms.filter((p) => !p.isFloor && !p.isWall);

  // Order ledges from upper-to-lower interleaved so early enemies occupy varied heights
  const sortedLedges = [...ledges].sort((a, b) => a.y - b.y || a.x - b.x);
  const slots: Array<{ x: number; y: number; dir: 1 | -1 }> = [];

  const isBlockedByWall = (x: number, y: number): boolean =>
    walls.some(
      (wall) =>
        x >= wall.x - 18 &&
        x <= wall.x + wall.w + 18 &&
        y >= wall.y - 4 &&
        y <= wall.y + wall.h + 10
    );

  // Primary pass: 1 slot near the center (slightly varied) of each ledge
  for (let i = 0; i < sortedLedges.length; i++) {
    const plat = sortedLedges[i];
    const margin = Math.min(36, Math.floor(plat.w * 0.25));
    const minX = plat.x + margin;
    const maxX = plat.x + plat.w - margin;
    if (maxX <= minX) continue;

    let sx = snapEven(plat.x + plat.w * (0.35 + rng() * 0.3));
    sx = clamp(sx, minX, maxX);
    if (isBlockedByWall(sx, plat.y)) {
      const leftAlt = clamp(plat.x + margin, minX, maxX);
      const rightAlt = clamp(plat.x + plat.w - margin, minX, maxX);
      sx = !isBlockedByWall(leftAlt, plat.y) ? leftAlt : rightAlt;
    }
    if (!isBlockedByWall(sx, plat.y)) {
      const dir: 1 | -1 = sx < PLAYFIELD_WIDTH / 2 ? 1 : -1;
      slots.push({ x: sx, y: plat.y, dir });
    }
  }

  // Secondary pass: wide ledges (>= 300px) offer a second well-spaced spawn point
  for (const plat of sortedLedges) {
    if (plat.w < 300) continue;
    const leftX = snapEven(plat.x + 62);
    const rightX = snapEven(plat.x + plat.w - 62);
    for (const cx of [leftX, rightX]) {
      if (isBlockedByWall(cx, plat.y)) continue;
      if (slots.some((s) => s.y === plat.y && Math.abs(s.x - cx) < 75)) continue;
      slots.push({ x: cx, y: plat.y, dir: cx < PLAYFIELD_WIDTH / 2 ? 1 : -1 });
    }
  }

  // Add safe floor slots far away from playerSpawn
  for (const fx of [110, 690, 260, 540]) {
    if (playerSpawn.y === FLOOR_Y && Math.abs(fx - playerSpawn.x) < 130) continue;
    if (isBlockedByWall(fx, FLOOR_Y)) continue;
    slots.push({ x: fx, y: FLOOR_Y, dir: fx < PLAYFIELD_WIDTH / 2 ? 1 : -1 });
  }

  // Deterministic shuffle of slot priority so enemies distribute dynamically per stage
  for (let i = slots.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [slots[i], slots[j]] = [slots[j], slots[i]];
  }

  return slots;
}

function addPlat(list: Platform[], x: number, y: number, w: number): void {
  const left = clamp(snapEven(x), WALL_THICKNESS, PLAYFIELD_WIDTH - WALL_THICKNESS - 90);
  const right = clamp(snapEven(x + w), left + 90, PLAYFIELD_WIDTH - WALL_THICKNESS);
  list.push({ x: left, y: snapEven(y), w: right - left, h: 16 });
}

// 12 distinct multi-tier arcade structural archetypes for unique stages 11..499
function generateUniqueStageTemplate(
  level: number,
  variantOffset: number
): ArenaTemplate {
  const rng = createSeededRng(level * 7919 + variantOffset * 104729);
  const archetype = (level + Math.floor(level / 12) + variantOffset) % 12;

  // Reachable vertical spacing: 80..92px between tiers (jump apex is ~114.5px)
  const y1 = snapEven(472 + randInt(rng, -6, 6));
  const y2 = snapEven(y1 - randInt(rng, 84, 92));
  const y3 = snapEven(y2 - randInt(rng, 84, 92));
  const y4 = snapEven(y3 - randInt(rng, 82, 90));
  const y5 = snapEven(Math.max(114, y4 - randInt(rng, 78, 86)));

  const plats: Platform[] = [FLOOR_PLAT];
  let playerSpawn = { x: 400, y: FLOOR_Y };

  switch (archetype) {
    case 0: {
      // Twin Wings + Alternating Bridges (Classic evolved)
      const w1 = randInt(rng, 190, 265);
      const b2 = randInt(rng, 320, 440);
      const w3 = randInt(rng, 170, 240);
      const b4 = randInt(rng, 340, 480);
      const c5 = randInt(rng, 180, 280);
      addPlat(plats, 22, y1, w1);
      addPlat(plats, 778 - w1, y1, w1);
      addPlat(plats, 400 - b2 / 2, y2, b2);
      addPlat(plats, 22, y3, w3);
      addPlat(plats, 778 - w3, y3, w3);
      addPlat(plats, 400 - b4 / 2, y4, b4);
      addPlat(plats, 400 - c5 / 2, y5, c5);
      playerSpawn = { x: rng() > 0.5 ? 400 : 140, y: FLOOR_Y };
      break;
    }
    case 1: {
      // Triple Island Hall (3-column split per floor)
      const side1 = randInt(rng, 165, 215);
      const mid1 = randInt(rng, 160, 210);
      const bridge2 = randInt(rng, 210, 260);
      const side3 = randInt(rng, 155, 205);
      const mid3 = randInt(rng, 150, 210);
      addPlat(plats, 22, y1, side1);
      addPlat(plats, 400 - mid1 / 2, y1, mid1);
      addPlat(plats, 778 - side1, y1, side1);
      addPlat(plats, randInt(rng, 110, 150), y2, bridge2);
      addPlat(plats, randInt(rng, 420, 470), y2, bridge2);
      addPlat(plats, 22, y3, side3);
      addPlat(plats, 400 - mid3 / 2, y3, mid3);
      addPlat(plats, 778 - side3, y3, side3);
      addPlat(plats, randInt(rng, 125, 165), y4, randInt(rng, 190, 230));
      addPlat(plats, randInt(rng, 425, 475), y4, randInt(rng, 190, 230));
      addPlat(plats, 400 - randInt(rng, 180, 260) / 2, y5, randInt(rng, 180, 260));
      playerSpawn = { x: 400, y: FLOOR_Y };
      break;
    }
    case 2: {
      // Staircase Cascade (Asymmetric sweeping diagonal terraces)
      const shift = randInt(rng, -28, 28);
      addPlat(plats, 22, y1, randInt(rng, 240, 310));
      addPlat(plats, 460 + shift, y1, randInt(rng, 200, 260));
      addPlat(plats, 190 + shift, y2, randInt(rng, 260, 340));
      addPlat(plats, 570, y2, randInt(rng, 150, 208));
      addPlat(plats, 22, y3, randInt(rng, 180, 235));
      addPlat(plats, 350 + shift, y3, randInt(rng, 260, 330));
      addPlat(plats, 130, y4, randInt(rng, 220, 270));
      addPlat(plats, 470, y4, randInt(rng, 220, 270));
      addPlat(plats, 270 + shift, y5, randInt(rng, 210, 270));
      playerSpawn = { x: 140, y: FLOOR_Y };
      break;
    }
    case 3: {
      // Central Stone Pillar Vault (with crisp snow-bounce divider!)
      const wallH = y1 - y3;
      const wallX = snapEven(400 - 14 + randInt(rng, -18, 18));
      plats.push({ x: wallX, y: y3, w: 28, h: wallH, isWall: true });
      addPlat(plats, 55, y1, randInt(rng, 210, 260));
      addPlat(plats, 745 - randInt(rng, 210, 260), y1, randInt(rng, 210, 260));
      addPlat(plats, 22, y2, randInt(rng, 200, 250));
      addPlat(plats, 778 - randInt(rng, 200, 250), y2, randInt(rng, 200, 250));
      addPlat(plats, 140, y3, 520);
      addPlat(plats, 22, y4, randInt(rng, 180, 220));
      addPlat(plats, 778 - randInt(rng, 180, 220), y4, randInt(rng, 180, 220));
      addPlat(plats, 400 - randInt(rng, 220, 300) / 2, y5, randInt(rng, 220, 300));
      playerSpawn = { x: 200, y: FLOOR_Y };
      break;
    }
    case 4: {
      // Pyramid Fortress (Widest at base, tapering to peak + side perches)
      const w1 = randInt(rng, 520, 620);
      const w2 = randInt(rng, 400, 480);
      const w3 = randInt(rng, 280, 350);
      const w4 = randInt(rng, 190, 240);
      const sideW = randInt(rng, 105, 145);
      addPlat(plats, 400 - w1 / 2, y1, w1);
      addPlat(plats, 400 - w2 / 2, y2, w2);
      addPlat(plats, 400 - w3 / 2, y3, w3);
      addPlat(plats, 22, y3 - 12, sideW);
      addPlat(plats, 778 - sideW, y3 - 12, sideW);
      addPlat(plats, 400 - w4 / 2, y4, w4);
      addPlat(plats, 22, y5 + 10, randInt(rng, 140, 180));
      addPlat(plats, 778 - randInt(rng, 140, 180), y5 + 10, randInt(rng, 140, 180));
      playerSpawn = { x: 400, y: FLOOR_Y };
      break;
    }
    case 5: {
      // Hourglass Amphitheater (Narrow waist, wide top & bottom shelves)
      const w1 = randInt(rng, 240, 300);
      const w2 = randInt(rng, 175, 225);
      const midW = randInt(rng, 210, 280);
      const w4 = randInt(rng, 175, 225);
      const w5 = randInt(rng, 440, 560);
      addPlat(plats, 22, y1, w1);
      addPlat(plats, 778 - w1, y1, w1);
      addPlat(plats, 110, y2, w2);
      addPlat(plats, 690 - w2, y2, w2);
      addPlat(plats, 400 - midW / 2, y3, midW);
      addPlat(plats, 95, y4, w4);
      addPlat(plats, 705 - w4, y4, w4);
      addPlat(plats, 400 - w5 / 2, y5, w5);
      playerSpawn = { x: 400, y: FLOOR_Y };
      break;
    }
    case 6: {
      // Twin Castle Gates (Two vertical snow-bounce walls flanking central bridge)
      const gateL = snapEven(randInt(rng, 200, 236));
      const gateR = snapEven(PLAYFIELD_WIDTH - gateL - 24);
      plats.push({ x: gateL, y: y2, w: 24, h: y1 - y2 + 16, isWall: true });
      plats.push({ x: gateR, y: y2, w: 24, h: y1 - y2 + 16, isWall: true });
      addPlat(plats, 22, y1, gateL - 22);
      addPlat(plats, 400 - randInt(rng, 170, 220) / 2, y1, randInt(rng, 170, 220));
      addPlat(plats, gateR + 24, y1, 778 - (gateR + 24));
      addPlat(plats, 120, y2, 560);
      addPlat(plats, 22, y3, randInt(rng, 180, 230));
      addPlat(plats, 778 - randInt(rng, 180, 230), y3, randInt(rng, 180, 230));
      addPlat(plats, 400 - randInt(rng, 300, 390) / 2, y4, randInt(rng, 300, 390));
      addPlat(plats, 400 - randInt(rng, 170, 230) / 2, y5, randInt(rng, 170, 230));
      playerSpawn = { x: 400, y: FLOOR_Y };
      break;
    }
    case 7: {
      // Switchback Zig-Zag Spire (Rapid left-right ascending chutes)
      const off = randInt(rng, -24, 24);
      addPlat(plats, 130 + off, y1, randInt(rng, 420, 520));
      addPlat(plats, 22, y2, randInt(rng, 200, 250));
      addPlat(plats, 520, y2, randInt(rng, 200, 258));
      addPlat(plats, 190 - off, y3, randInt(rng, 360, 440));
      addPlat(plats, 22, y4, randInt(rng, 170, 220));
      addPlat(plats, 580, y4, randInt(rng, 170, 198));
      addPlat(plats, 170, y5, randInt(rng, 190, 230));
      addPlat(plats, 430, y5, randInt(rng, 190, 230));
      playerSpawn = { x: 90, y: FLOOR_Y };
      break;
    }
    case 8: {
      // Three-Crown Penthouse (Side balconies + 3 top battle perches)
      addPlat(plats, 60, y1, randInt(rng, 190, 240));
      addPlat(plats, 740 - randInt(rng, 190, 240), y1, randInt(rng, 190, 240));
      addPlat(plats, 210, y2, randInt(rng, 340, 400));
      addPlat(plats, 22, y3, randInt(rng, 190, 240));
      addPlat(plats, 778 - randInt(rng, 190, 240), y3, randInt(rng, 190, 240));
      addPlat(plats, 130, y4, randInt(rng, 490, 560));
      addPlat(plats, 36, y5, randInt(rng, 160, 195));
      addPlat(plats, 310, y5, randInt(rng, 165, 195));
      addPlat(plats, 580, y5, randInt(rng, 160, 195));
      playerSpawn = { x: 400, y: FLOOR_Y };
      break;
    }
    case 9: {
      // Split Chimney Chambers (Asymmetric upper bounce divider + wide decks)
      const divX = snapEven(400 - 12 + randInt(rng, -24, 24));
      plats.push({ x: divX, y: y5 + 16, w: 24, h: y3 - y5 - 16, isWall: true });
      addPlat(plats, 22, y1, randInt(rng, 220, 270));
      addPlat(plats, 530, y1, randInt(rng, 220, 248));
      addPlat(plats, 150, y2, randInt(rng, 460, 520));
      addPlat(plats, 22, y3, randInt(rng, 180, 220));
      addPlat(plats, 290, y3, randInt(rng, 210, 240));
      addPlat(plats, 570, y3, randInt(rng, 180, 208));
      addPlat(plats, 90, y4, randInt(rng, 210, 250));
      addPlat(plats, 500, y4, randInt(rng, 210, 250));
      addPlat(plats, 210, y5, 380);
      playerSpawn = { x: 640, y: FLOOR_Y };
      break;
    }
    case 10: {
      // Twin-Bridge Catacombs (Offset alternating double decks)
      const shift = randInt(rng, -24, 24);
      addPlat(plats, 90 + shift, y1, randInt(rng, 210, 250));
      addPlat(plats, 460 + shift, y1, randInt(rng, 210, 250));
      addPlat(plats, 22, y2, randInt(rng, 190, 230));
      addPlat(plats, 310, y2, randInt(rng, 180, 220));
      addPlat(plats, 560, y2, randInt(rng, 190, 218));
      addPlat(plats, 140 - shift, y3, randInt(rng, 200, 245));
      addPlat(plats, 440 - shift, y3, randInt(rng, 200, 245));
      addPlat(plats, 22, y4, randInt(rng, 210, 260));
      addPlat(plats, 520, y4, randInt(rng, 210, 258));
      addPlat(plats, 260, y5, randInt(rng, 260, 320));
      playerSpawn = { x: 400, y: FLOOR_Y };
      break;
    }
    default: {
      // Asymmetric Sky Fortress (Side drop shaft + terraced keep)
      const leftHeavy = rng() > 0.5;
      addPlat(plats, 22, y1, leftHeavy ? 330 : 200);
      addPlat(plats, leftHeavy ? 460 : 410, y1, leftHeavy ? 290 : 350);
      addPlat(plats, 110, y2, randInt(rng, 240, 290));
      addPlat(plats, 450, y2, randInt(rng, 220, 270));
      addPlat(plats, 22, y3, randInt(rng, 175, 220));
      addPlat(plats, 280, y3, randInt(rng, 240, 290));
      addPlat(plats, 590, y3, randInt(rng, 165, 188));
      addPlat(plats, 130, y4, randInt(rng, 500, 560));
      addPlat(plats, leftHeavy ? 80 : 440, y5, randInt(rng, 220, 260));
      playerSpawn = { x: leftHeavy ? 390 : 210, y: FLOOR_Y };
      break;
    }
  }

  const baseTemplate: ArenaTemplate = {
    platforms: plats,
    playerSpawn,
    slots: deriveSlotsFromPlatforms(plats, playerSpawn, rng),
  };

  // Mirror odd-indexed cycles for extra spatial freshness
  return level % 4 >= 2 ? mirrorTemplateHorizontally(baseTemplate) : baseTemplate;
}

// Varied Boss Arena generator for all 50 Boss stages (Floors 10, 20, ..., 500)
function generateUniqueBossTemplate(chapterIdx: number): ArenaTemplate {
  const rng = createSeededRng((chapterIdx + 1) * 44927 + 997);
  const style = chapterIdx % 6;

  const y1 = snapEven(472 + randInt(rng, -8, 6));
  const y2 = snapEven(y1 - randInt(rng, 84, 92));
  const y3 = snapEven(y2 - randInt(rng, 84, 92));
  const y4 = snapEven(y3 - randInt(rng, 78, 88));

  const plats: Platform[] = [FLOOR_PLAT];
  let playerSpawn = { x: 110, y: FLOOR_Y };

  switch (style) {
    case 0: {
      // Classic Boss Wings + Center Sanctuary
      const w1 = randInt(rng, 170, 220);
      const midW = randInt(rng, 420, 500);
      const w3 = randInt(rng, 160, 210);
      const topW = randInt(rng, 240, 310);
      addPlat(plats, 22, y1, w1);
      addPlat(plats, 778 - w1, y1, w1);
      addPlat(plats, 400 - midW / 2, y2, midW);
      addPlat(plats, 22, y3, w3);
      addPlat(plats, 778 - w3, y3, w3);
      addPlat(plats, 400 - topW / 2, y4, topW);
      break;
    }
    case 1: {
      // Twin Turret Balconies + Split Center Decks
      const w1 = randInt(rng, 180, 230);
      addPlat(plats, 40, y1, w1);
      addPlat(plats, 760 - w1, y1, w1);
      addPlat(plats, 190, y2, 180);
      addPlat(plats, 430, y2, 180);
      addPlat(plats, 22, y3, 190);
      addPlat(plats, 588, y3, 190);
      addPlat(plats, 240, y4, 320);
      playerSpawn = { x: 130, y: FLOOR_Y };
      break;
    }
    case 2: {
      // Stepped Altar Arena (3-tier central assault)
      addPlat(plats, 22, y1, 160);
      addPlat(plats, 260, y1, 280);
      addPlat(plats, 618, y1, 160);
      addPlat(plats, 90, y2, 210);
      addPlat(plats, 500, y2, 210);
      addPlat(plats, 210, y3, 380);
      addPlat(plats, 22, y4, 170);
      addPlat(plats, 608, y4, 170);
      playerSpawn = { x: 160, y: FLOOR_Y };
      break;
    }
    case 3: {
      // Outer Bastion Pillars (Upper bounce pillars + fast wings)
      plats.push({ x: 220, y: y3, w: 22, h: y2 - y3, isWall: true });
      plats.push({ x: 558, y: y3, w: 22, h: y2 - y3, isWall: true });
      addPlat(plats, 22, y1, 210);
      addPlat(plats, 568, y1, 210);
      addPlat(plats, 160, y2, 480);
      addPlat(plats, 22, y3, 165);
      addPlat(plats, 613, y3, 165);
      addPlat(plats, 260, y4, 280);
      break;
    }
    case 4: {
      // Twin Bridge Stronghold
      addPlat(plats, 70, y1, 210);
      addPlat(plats, 520, y1, 210);
      addPlat(plats, 22, y2, 170);
      addPlat(plats, 250, y2, 300);
      addPlat(plats, 608, y2, 170);
      addPlat(plats, 130, y3, 220);
      addPlat(plats, 450, y3, 220);
      addPlat(plats, 280, y4, 240);
      break;
    }
    default: {
      // High-Low Gauntlet
      addPlat(plats, 22, y1, 230);
      addPlat(plats, 548, y1, 230);
      addPlat(plats, 190, y2, 420);
      addPlat(plats, 45, y3, 185);
      addPlat(plats, 570, y3, 185);
      addPlat(plats, 150, y4, 200);
      addPlat(plats, 450, y4, 200);
      break;
    }
  }

  return {
    platforms: plats,
    playerSpawn,
    slots: deriveSlotsFromPlatforms(plats, playerSpawn, rng),
  };
}

const STAGE_ADJECTIVES = [
  'Moonlit',
  'Frozen',
  'Lantern',
  'Crystal',
  'Starlight',
  'Glacial',
  'Obsidian',
  'Aurora',
  'Frostbite',
  'Royal',
  'Velvet',
  'Sapphire',
  'Crimson',
  'Emerald',
  'Astral',
  'Cobalt',
];

const STAGE_NOUNS = [
  'Courtyard',
  'Gallery',
  'Ramparts',
  'Parapet',
  'Belfry',
  'Vaults',
  'Bridge',
  'Spire',
  'Hall',
  'Sanctum',
  'Cloister',
  'Citadel',
  'Balcony',
  'Terrace',
  'Watchtower',
  'Catacombs',
];

function mirrorTemplateHorizontally(template: ArenaTemplate): ArenaTemplate {
  return {
    platforms: template.platforms.map((p) =>
      p.isFloor
        ? p
        : {
            ...p,
            x: PLAYFIELD_WIDTH - p.x - p.w,
          }
    ),
    playerSpawn: {
      x: PLAYFIELD_WIDTH - template.playerSpawn.x,
      y: template.playerSpawn.y,
    },
    slots: template.slots.map((s) => ({
      x: PLAYFIELD_WIDTH - s.x,
      y: s.y,
      dir: (s.dir === 1 ? -1 : 1) as 1 | -1,
    })),
  };
}

const ACTIVE_ENEMY_POOL: EnemyKind[] = [
  'gobbo',
  'spitfire',
  'zippy',
  'yeti',
];

function rosterSignature(roster: EnemyKind[]): string {
  const counts: Record<string, number> = {};
  for (const kind of roster) {
    counts[kind] = (counts[kind] ?? 0) + 1;
  }
  return Object.entries(counts)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([k, v]) => `${k}:${v}`)
    .join(',');
}

function pickEnemyRoster(
  level: number,
  count: number,
  prevSignature: string
): EnemyKind[] {
  // Classic Snow Bros Floors 1-5 enemy progression
  if (level === 1) return ['gobbo', 'gobbo', 'gobbo', 'gobbo'];
  if (level === 2) return ['gobbo', 'spitfire', 'gobbo', 'spitfire', 'gobbo'];
  if (level === 3) return ['gobbo', 'zippy', 'spitfire', 'gobbo', 'zippy'];
  if (level === 4) return ['gobbo', 'spitfire', 'zippy', 'yeti', 'gobbo'];
  if (level === 5) return ['spitfire', 'yeti', 'zippy', 'gobbo', 'spitfire', 'zippy'];

  // Deterministic rotating squad compositions across the 4 classic enemy types
  const buildCandidate = (attemptOffset: number): EnemyKind[] => {
    const seed = level + attemptOffset * 11;
    const leadIdx = (seed * 3 + Math.floor(seed / 4)) % ACTIVE_ENEMY_POOL.length;
    const supportIdx = (leadIdx + 1 + (seed % 3)) % ACTIVE_ENEMY_POOL.length;
    let wildcardIdx = (supportIdx + 1 + ((seed + 1) % 2)) % ACTIVE_ENEMY_POOL.length;
    if (wildcardIdx === leadIdx) wildcardIdx = (wildcardIdx + 1) % ACTIVE_ENEMY_POOL.length;
    const fourthIdx = [0, 1, 2, 3].find(
      (idx) => idx !== leadIdx && idx !== supportIdx && idx !== wildcardIdx
    ) ?? 0;

    const lead = ACTIVE_ENEMY_POOL[leadIdx];
    const support = ACTIVE_ENEMY_POOL[supportIdx];
    const wildcard = ACTIVE_ENEMY_POOL[wildcardIdx];
    const fourth = ACTIVE_ENEMY_POOL[fourthIdx];

    const pattern = (level + attemptOffset) % 5;
    const result: EnemyKind[] = [];
    for (let i = 0; i < count; i++) {
      if (pattern === 0) {
        if (i < Math.ceil(count * 0.45)) result.push(lead);
        else if (i < Math.ceil(count * 0.78)) result.push(support);
        else result.push(wildcard);
      } else if (pattern === 1) {
        const trio = [lead, support, wildcard];
        result.push(trio[i % trio.length]);
      } else if (pattern === 2) {
        const quad = [lead, support, wildcard, fourth];
        result.push(quad[i % quad.length]);
      } else if (pattern === 3) {
        if (i % 3 === 0) result.push(lead);
        else if (i % 3 === 1) result.push(wildcard);
        else result.push(support);
      } else {
        if (i === 0 || i === count - 1) result.push(fourth);
        else if (i % 2 === 0) result.push(lead);
        else result.push(support);
      }
    }
    return result;
  };

  for (let attempt = 0; attempt < 12; attempt++) {
    const candidate = buildCandidate(attempt);
    if (rosterSignature(candidate) !== prevSignature) {
      return candidate;
    }
  }
  return buildCandidate(0);
}

function layoutSignature(platforms: Platform[]): string {
  return platforms
    .filter((p) => !p.isFloor)
    .map((p) => `${p.x},${p.y},${p.w},${p.h},${p.isWall ? 1 : 0}`)
    .sort()
    .join('|');
}

function buildStages500(): StageConfig[] {
  const list: StageConfig[] = [];
  const usedLayoutSignatures = new Set<string>();
  let prevEnemySignature = '';

  for (let i = 0; i < 500; i++) {
    const level = i + 1;
    const chapterIdx = Math.floor(i / 10);
    const chapter = getChapterForIndex(chapterIdx);
    const palette = getStagePalette(i);
    const isBoss = level % 10 === 0;

    if (isBoss) {
      let bossTemplate = generateUniqueBossTemplate(chapterIdx);
      let sig = layoutSignature(bossTemplate.platforms);
      let nudge = 1;
      while (usedLayoutSignatures.has(sig)) {
        bossTemplate = generateUniqueBossTemplate(chapterIdx + nudge * 53);
        sig = layoutSignature(bossTemplate.platforms);
        nudge++;
      }
      usedLayoutSignatures.add(sig);

      const minionCount = level >= 50 ? 3 : 2;
      const minionChoices: EnemyKind[] = ['gobbo', 'zippy', 'spitfire'];
      const enemies: EnemySpawn[] = bossTemplate.slots
        .slice(0, minionCount)
        .map((slot, idx) => ({
          kind: minionChoices[(idx + chapterIdx) % minionChoices.length],
          x: slot.x,
          y: slot.y,
          dir: slot.dir,
        }));

      list.push({
        id: level,
        name: `${chapter.bossName}'s ${chapter.name}`,
        subtitle: `Floor ${level} Boss! Freeze minions and roll snowballs into ${chapter.bossName}!`,
        palette,
        platforms: bossTemplate.platforms,
        playerSpawn: bossTemplate.playerSpawn,
        enemies,
        boss: {
          kind: chapter.bossKind,
          name: chapter.bossName,
          x: 620,
          y: FLOOR_Y,
          maxHp: Math.min(28, 10 + Math.floor(chapterIdx * 0.35)) + (level === 500 ? 6 : 0),
        },
      });
      continue;
    }

    let template: ArenaTemplate;
    if (level <= 9) {
      template = REAL_ARCADE_LAYOUTS[level - 1];
      usedLayoutSignatures.add(layoutSignature(template.platforms));
    } else {
      let attempt = 0;
      template = generateUniqueStageTemplate(level, attempt);
      let sig = layoutSignature(template.platforms);
      while (usedLayoutSignatures.has(sig)) {
        attempt++;
        template = generateUniqueStageTemplate(level, attempt);
        sig = layoutSignature(template.platforms);
      }
      usedLayoutSignatures.add(sig);
    }

    const enemyCount =
      level === 1
        ? 4
        : level <= 5
          ? 5
          : Math.min(12, 6 + Math.floor((level - 6) / 42));

    const roster = pickEnemyRoster(level, enemyCount, prevEnemySignature);
    prevEnemySignature = rosterSignature(roster);

    const enemies: EnemySpawn[] = roster.map((kind, idx) => {
      const slot = template.slots[idx % template.slots.length];
      return {
        kind,
        x: slot.x,
        y: slot.y,
        dir: slot.dir,
      };
    });

    const adj = STAGE_ADJECTIVES[(i * 3 + chapterIdx) % STAGE_ADJECTIVES.length];
    const noun = STAGE_NOUNS[(i * 5 + chapterIdx * 2) % STAGE_NOUNS.length];
    const stageName = `Floor ${level} · ${adj} ${noun}`;

    list.push({
      id: level,
      name: stageName,
      subtitle: `Area ${chapterIdx + 1}: ${chapter.name} · Clear all ${enemyCount} monsters!`,
      palette,
      platforms: template.platforms,
      playerSpawn: template.playerSpawn,
      enemies,
    });
  }

  return list;
}

export const STAGES: StageConfig[] = buildStages500();
