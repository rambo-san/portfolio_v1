export type PointXZ = { x: number; z: number };
export type RectXZ = { minX: number; maxX: number; minZ: number; maxZ: number };

export const PLAYER_RADIUS = 0.28;

export function normalizeMovement(x: number, z: number): PointXZ {
  const length = Math.max(1, Math.hypot(x, z));
  return { x: x / length, z: z / length };
}

export function simulationDelta(delta: number) {
  return Math.min(Math.max(Number.isFinite(delta) ? delta : 0, 0), 0.05);
}

export function isWalkable(point: PointXZ, floors: readonly RectXZ[], walls: readonly RectXZ[], radius = PLAYER_RADIUS) {
  const onGround = (x: number, z: number) => floors.some(f => x >= f.minX && x <= f.maxX && z >= f.minZ && z <= f.maxZ);
  // Check the footprint against the union, so adjacent floors have no invisible seam.
  for (const dx of [-radius, 0, radius]) {
    for (const dz of [-radius, 0, radius]) {
      if (!onGround(point.x + dx, point.z + dz)) return false;
    }
  }
  return !walls.some(w => point.x > w.minX - radius && point.x < w.maxX + radius &&
    point.z > w.minZ - radius && point.z < w.maxZ + radius);
}

export function moveWithCollision(position: PointXZ, movement: PointXZ, floors: readonly RectXZ[], walls: readonly RectXZ[]) {
  const result = { ...position };
  const steps = Math.max(1, Math.ceil(Math.hypot(movement.x, movement.z) / 0.1));
  // Bound work even for invalid external input. Normal play delta is clamped upstream.
  if (!Number.isFinite(steps) || steps > 1000) return result;
  const dx = movement.x / steps;
  const dz = movement.z / steps;
  for (let i = 0; i < steps; i++) {
    if (isWalkable({ x: result.x + dx, z: result.z }, floors, walls)) result.x += dx;
    if (isWalkable({ x: result.x, z: result.z + dz }, floors, walls)) result.z += dz;
  }
  return result;
}
