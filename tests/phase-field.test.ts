import assert from 'node:assert/strict';
import test from 'node:test';

import {
  classifyRegime,
  computeVelocity,
  formatGainReadout,
  limitCycleRadius,
  type PhaseParticle,
  stepParticle,
} from '../src/lib/phase-field.ts';

test('classifyRegime separates contracting, critical, and oscillatory bands', () => {
  assert.equal(classifyRegime(0.52), 'contracting');
  assert.equal(classifyRegime(0.0), 'critical');
  assert.equal(classifyRegime(-0.07), 'critical');
  assert.equal(classifyRegime(-0.3), 'divergent');
});

test('limitCycleRadius is defined only below the critical threshold', () => {
  assert.equal(limitCycleRadius(0.4), null);
  assert.equal(limitCycleRadius(0.0), null);
  const r = limitCycleRadius(-0.34);
  if (r === null) {
    assert.fail('expected non-null limit cycle radius');
  }
  assert.ok(Math.abs(r - Math.sqrt(0.55)) < 1e-12);
});

test('positive damping produces inward radial velocity', () => {
  const { vx, vy } = computeVelocity(1.0, 0.0, 0.6);
  const radialDot = vx * 1.0 + vy * 0.0;
  assert.ok(radialDot < 0);
});

test('negative damping grows trajectories inside the limit cycle and damps outside', () => {
  const mu = -0.34;
  const inner = computeVelocity(0.2, 0.0, mu);
  const outer = computeVelocity(1.2, 0.0, mu);
  assert.ok(inner.vx > 0);
  assert.ok(outer.vx < 0);
});

test('active pointer perturbation alters field velocity locally', () => {
  const unperturbed = computeVelocity(0.5, 0.2, 0.3);
  const perturbed = computeVelocity(0.5, 0.2, 0.3, {
    active: true,
    x: 0.35,
    y: 0.1,
  });
  assert.notEqual(perturbed.vx, unperturbed.vx);
  assert.notEqual(perturbed.vy, unperturbed.vy);
});

test('stepParticle advances position and bounds history length', () => {
  let p: PhaseParticle = { x: 0.8, y: 0.0, age: 0, maxAge: 200, history: [] };
  for (let i = 0; i < 40; i++) {
    p = stepParticle(p, 0.5, 0.016);
  }
  assert.equal(p.history.length, 30);
  assert.ok(Math.hypot(p.x, p.y) < 0.8);
});

test('formatGainReadout prints explicit sign and two decimals', () => {
  assert.equal(formatGainReadout(0.5), 'μ = +0.50');
  assert.equal(formatGainReadout(-0.25), 'μ = -0.25');
});
