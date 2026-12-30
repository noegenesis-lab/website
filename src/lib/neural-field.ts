export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface ProjectedPoint {
  x: number;
  y: number;
  depth: number;
  scale: number;
}

export interface BarrierParticle {
  x: number;
  z: number;
  vx: number;
  vz: number;
  life: number;
  maxLife: number;
  isAccent: boolean;
  trail: Vec3[];
}

export const MANIFOLD_RADIUS = 1.05;
export const MAX_TRAIL_POINTS = 34;

/**
 * Generic textbook smooth radial barrier height: flat equilibrium interior
 * transitioning steeply into a confining wall near the boundary radius.
 * Strictly a conceptual illustration unrelated to any unpublished equations.
 */
export function barrierPotential(r: number, radius = MANIFOLD_RADIUS): number {
  const n = Math.min(1.06, Math.max(0, r / radius));
  return 0.78 * n ** 6;
}

/**
 * Radial slope dV/dr of the generic barrier surface, used to deflect
 * particles tangentially/inward along the rising potential wall.
 */
export function barrierGradient(
  x: number,
  z: number,
  radius = MANIFOLD_RADIUS,
): { gx: number; gz: number } {
  const r = Math.hypot(x, z);
  if (r < 1e-6) {
    return { gx: 0, gz: 0 };
  }
  const n = Math.min(1.08, r / radius);
  const dVdr = (0.78 * 6 * n ** 5) / radius;
  return {
    gx: (dVdr * x) / r,
    gz: (dVdr * z) / r,
  };
}

export function surfacePoint(
  x: number,
  z: number,
  radius = MANIFOLD_RADIUS,
): Vec3 {
  const r = Math.hypot(x, z);
  return {
    x,
    y: barrierPotential(r, radius) - 0.24,
    z,
  };
}

export function rotateVec3(p: Vec3, yaw: number, pitch: number): Vec3 {
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const x1 = p.x * cosY + p.z * sinY;
  const z1 = -p.x * sinY + p.z * cosY;

  const cosX = Math.cos(pitch);
  const sinX = Math.sin(pitch);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

export function projectPoint(
  p: Vec3,
  centerX: number,
  centerY: number,
  scalePx: number,
  cameraDistance = 3.8,
): ProjectedPoint {
  const perspective = cameraDistance / Math.max(0.6, cameraDistance - p.z);
  return {
    x: centerX + p.x * scalePx * perspective,
    y: centerY - p.y * scalePx * perspective,
    depth: (p.z + 1.2) / 2.4,
    scale: perspective,
  };
}

export function generateContourRing(
  radialFrac: number,
  segments = 96,
  radius = MANIFOLD_RADIUS,
): Vec3[] {
  const r = radialFrac * radius;
  const y = barrierPotential(r, radius) - 0.24;
  const pts: Vec3[] = [];
  for (let i = 0; i <= segments; i++) {
    const theta = (i / segments) * Math.PI * 2;
    pts.push({ x: Math.cos(theta) * r, y, z: Math.sin(theta) * r });
  }
  return pts;
}

export function generateRadialProfile(
  theta: number,
  steps = 34,
  radius = MANIFOLD_RADIUS,
): Vec3[] {
  const cosT = Math.cos(theta);
  const sinT = Math.sin(theta);
  const pts: Vec3[] = [];
  for (let i = 0; i <= steps; i++) {
    const r = (i / steps) * radius;
    pts.push({
      x: cosT * r,
      y: barrierPotential(r, radius) - 0.24,
      z: sinT * r,
    });
  }
  return pts;
}

export function createBarrierParticle(
  randomFn: () => number = Math.random,
  randomizeLife = false,
): BarrierParticle {
  const theta = randomFn() * Math.PI * 2;
  const r = 0.12 + randomFn() * 0.62;
  const x = Math.cos(theta) * r;
  const z = Math.sin(theta) * r;
  const speed = 0.42 + randomFn() * 0.34;
  const dir = theta + (randomFn() - 0.5) * 1.4 + Math.PI * 0.38;

  return {
    x,
    z,
    vx: Math.cos(dir) * speed,
    vz: Math.sin(dir) * speed,
    life: randomizeLife ? Math.floor(randomFn() * 140) : 0,
    maxLife: 200 + Math.floor(randomFn() * 180),
    isAccent: randomFn() < 0.38,
    trail: [],
  };
}

export function stepBarrierParticle(
  particle: BarrierParticle,
  dt: number,
  radius = MANIFOLD_RADIUS,
  randomFn: () => number = Math.random,
): { particle: BarrierParticle; energy: number } {
  const { gx, gz } = barrierGradient(particle.x, particle.z, radius);

  // Subtle restoring potential + gentle angular drift keeping trajectories active
  const r = Math.hypot(particle.x, particle.z) || 1;
  const swirl = 0.08;
  const ax = -gx * 1.15 - (particle.z / r) * swirl - particle.vx * 0.03;
  const az = -gz * 1.15 + (particle.x / r) * swirl - particle.vz * 0.03;

  const vx = particle.vx + ax * dt;
  const vz = particle.vz + az * dt;
  let nextX = particle.x + vx * dt;
  let nextZ = particle.z + vz * dt;

  // Hard radial safety bound at rim
  const nextR = Math.hypot(nextX, nextZ);
  if (nextR > radius * 0.99) {
    const scale = (radius * 0.99) / nextR;
    nextX *= scale;
    nextZ *= scale;
  }

  const nextLife = particle.life + 1;
  if (nextLife > particle.maxLife) {
    return { particle: createBarrierParticle(randomFn, false), energy: 0 };
  }

  const pos = surfacePoint(nextX, nextZ, radius);
  const trail = [...particle.trail, pos];
  if (trail.length > MAX_TRAIL_POINTS) {
    trail.shift();
  }

  const energy = Math.min(
    1,
    barrierPotential(Math.hypot(nextX, nextZ), radius) / 0.78,
  );
  return {
    particle: {
      ...particle,
      x: nextX,
      z: nextZ,
      vx,
      vz,
      life: nextLife,
      trail,
    },
    energy,
  };
}

export function envelopeOpacity(life: number, maxLife: number): number {
  if (maxLife <= 0) return 0;
  const t = Math.min(1, Math.max(0, life / maxLife));
  return Math.sin(t * Math.PI);
}
