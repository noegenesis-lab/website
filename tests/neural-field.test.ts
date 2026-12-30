import assert from 'node:assert/strict';
import test from 'node:test';

import {
  barrierGradient,
  barrierPotential,
  createBarrierParticle,
  envelopeOpacity,
  generateContourRing,
  generateRadialProfile,
  MANIFOLD_RADIUS,
  MAX_TRAIL_POINTS,
  projectPoint,
  rotateVec3,
  stepBarrierParticle,
} from '../src/lib/neural-field.ts';

test('barrierPotential is flat near origin and rises monotonically to the wall', () => {
  const v0 = barrierPotential(0);
  const vMid = barrierPotential(0.5 * MANIFOLD_RADIUS);
  const vRim = barrierPotential(MANIFOLD_RADIUS);
  assert.equal(v0, 0);
  assert.ok(vMid < 0.02);
  assert.ok(vRim > vMid * 20);
});

test('barrierGradient points radially outward with zero force at origin', () => {
  const origin = barrierGradient(0, 0);
  assert.equal(origin.gx, 0);
  assert.equal(origin.gz, 0);

  const edge = barrierGradient(0.9 * MANIFOLD_RADIUS, 0);
  assert.ok(edge.gx > 0);
  assert.equal(edge.gz, 0);
});

test('rotateVec3 preserves norm and projectPoint scales by depth', () => {
  const p = { x: 0.4, y: 0.2, z: 0.5 };
  const r = rotateVec3(p, 0.7, 0.45);
  assert.ok(
    Math.abs(Math.hypot(p.x, p.y, p.z) - Math.hypot(r.x, r.y, r.z)) < 1e-12,
  );

  const front = projectPoint({ x: 0.3, y: 0, z: 0.8 }, 400, 300, 200);
  const back = projectPoint({ x: 0.3, y: 0, z: -0.8 }, 400, 300, 200);
  assert.ok(front.scale > back.scale);
});

test('generateContourRing and generateRadialProfile match manifold height', () => {
  const ring = generateContourRing(0.85, 48);
  assert.equal(ring.length, 49);
  const expectedY = barrierPotential(0.85 * MANIFOLD_RADIUS) - 0.24;
  for (const pt of ring) {
    assert.ok(Math.abs(pt.y - expectedY) < 1e-12);
  }

  const profile = generateRadialProfile(Math.PI / 4, 20);
  assert.equal(profile.length, 21);
  assert.ok(profile[20].y > profile[0].y);
});

test('stepBarrierParticle keeps trajectories strictly bounded and caps trail length', () => {
  let state = createBarrierParticle(() => 0.4, false);
  for (let i = 0; i < MAX_TRAIL_POINTS + 30; i++) {
    state = stepBarrierParticle(
      state,
      0.025,
      MANIFOLD_RADIUS,
      () => 0.4,
    ).particle;
    const r = Math.hypot(state.x, state.z);
    assert.ok(r <= MANIFOLD_RADIUS);
  }
  assert.equal(state.trail.length, MAX_TRAIL_POINTS);
});

test('envelopeOpacity vanishes at endpoints and peaks at mid-life', () => {
  assert.equal(envelopeOpacity(0, 100), 0);
  assert.ok(Math.abs(envelopeOpacity(50, 100) - 1) < 1e-12);
  assert.ok(envelopeOpacity(100, 100) < 1e-12);
});
