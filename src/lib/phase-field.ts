export type PhaseRegime = 'contracting' | 'critical' | 'divergent';

export interface Vector2 {
  x: number;
  y: number;
}

export interface Velocity {
  vx: number;
  vy: number;
}

export interface PhaseParticle {
  x: number;
  y: number;
  age: number;
  maxAge: number;
  history: Vector2[];
}

export interface PointerPerturbation {
  active: boolean;
  x: number;
  y: number;
}

export const CRITICAL_BAND = 0.08;
export const ORBIT_LIMIT_SCALE = 0.55;
export const ORBIT_CUBIC_DAMPING = 0.34;
export const MAX_PARTICLE_RADIUS = 1.6;
export const MIN_CONTRACT_RADIUS = 0.04;
export const MAX_HISTORY_LENGTH = 30;

export function classifyRegime(mu: number): PhaseRegime {
  if (Math.abs(mu) < CRITICAL_BAND) {
    return 'critical';
  }
  return mu > 0 ? 'contracting' : 'divergent';
}

export function limitCycleRadius(mu: number): number | null {
  if (mu >= -0.02) {
    return null;
  }
  return Math.sqrt((-mu * ORBIT_LIMIT_SCALE) / ORBIT_CUBIC_DAMPING);
}

/**
 * Computes velocity for a generic Hopf-style radial normal form
 * with an optional localized vortex perturbation around the pointer.
 */
export function computeVelocity(
  x: number,
  y: number,
  mu: number,
  pointer?: PointerPerturbation,
): Velocity {
  const r2 = x * x + y * y;
  const omega = 0.92 + 0.1 * Math.sin(3 * Math.atan2(y, x));
  const radial =
    mu >= 0
      ? -mu * 0.68 - 0.08 * r2
      : -mu * ORBIT_LIMIT_SCALE - ORBIT_CUBIC_DAMPING * r2;

  let vx = radial * x - omega * y;
  let vy = omega * x + radial * y;

  if (pointer?.active) {
    const dx = x - pointer.x;
    const dy = y - pointer.y;
    const d2 = dx * dx + dy * dy + 0.06;
    const push = Math.exp(-d2 * 2.2) * 1.15;
    vx += (dx * 0.55 - dy * 0.85) * push;
    vy += (dy * 0.55 + dx * 0.85) * push;
  }

  return { vx, vy };
}

export function createParticle(
  randomFn: () => number = Math.random,
  randomizeAge = false,
): PhaseParticle {
  const theta = randomFn() * Math.PI * 2;
  const radius = 0.24 + randomFn() * 1.18;
  return {
    x: Math.cos(theta) * radius,
    y: Math.sin(theta) * radius,
    age: randomizeAge ? Math.floor(randomFn() * 80) : 0,
    maxAge: 110 + Math.floor(randomFn() * 90),
    history: [],
  };
}

export function stepParticle(
  particle: PhaseParticle,
  mu: number,
  dt: number,
  pointer?: PointerPerturbation,
  randomFn: () => number = Math.random,
): PhaseParticle {
  const { vx, vy } = computeVelocity(particle.x, particle.y, mu, pointer);
  const nextX = particle.x + vx * dt;
  const nextY = particle.y + vy * dt;
  const nextAge = particle.age + 1;
  const radius = Math.hypot(nextX, nextY);

  if (
    nextAge > particle.maxAge ||
    radius > MAX_PARTICLE_RADIUS ||
    (mu > 0.16 && radius < MIN_CONTRACT_RADIUS)
  ) {
    return createParticle(randomFn, false);
  }

  const nextHistory = [...particle.history, { x: nextX, y: nextY }];
  if (nextHistory.length > MAX_HISTORY_LENGTH) {
    nextHistory.shift();
  }

  return {
    ...particle,
    x: nextX,
    y: nextY,
    age: nextAge,
    history: nextHistory,
  };
}

export function formatGainReadout(mu: number): string {
  const sign = mu >= 0 ? '+' : '';
  return `μ = ${sign}${mu.toFixed(2)}`;
}
