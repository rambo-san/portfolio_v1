import type { RectXZ } from './collision';

export type Vec3 = [number, number, number];
export type GiftRoom = {
  id: string;
  title: string;
  theme: { wall: string; floor: string; accent: string };
  spawn: Vec3;
  floors: RectXZ[];
  walls: RectXZ[];
  obstacles: RectXZ[];
  item: { id: string; position: Vec3; src: string; caption: string };
};

export const firstRoom: GiftRoom = {
  id: 'the-little-beginning',
  title: 'The little beginning',
  theme: { wall: '#c9b6ed', floor: '#fff0d9', accent: '#f16d65' },
  spawn: [0, 1.65, 3],
  floors: [
    { minX: -6, maxX: 6, minZ: -6, maxZ: 6 },
    { minX: -1.4, maxX: 1.4, minZ: -9, maxZ: -6 },
  ],
  walls: [
    { minX: -6.25, maxX: -6, minZ: -6.25, maxZ: 6.25 },
    { minX: 6, maxX: 6.25, minZ: -6.25, maxZ: 6.25 },
    { minX: -6, maxX: 6, minZ: 6, maxZ: 6.25 },
    { minX: -6, maxX: -1.4, minZ: -6.25, maxZ: -6 },
    { minX: 1.4, maxX: 6, minZ: -6.25, maxZ: -6 },
  ],
  obstacles: [{ minX: -.62, maxX: .62, minZ: -3.12, maxZ: -1.88 }],
  item: {
    id: 'placeholder-memory', position: [0, 1.5, -2.5],
    src: '/gift/placeholders/memory-card.svg',
    caption: 'A memory will go here. For now, a little sunshine.',
  },
};

export const roomColliders = [...firstRoom.walls, ...firstRoom.obstacles];
