import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calculate, profiles, rateOn } from '../src/index.ts';

test('HMRC first band moves from 45p to 55p on 6 April 2026', () => {
  assert.equal(rateOn('GB', '2026-04-05').ratePerUnit, 0.45);
  assert.equal(rateOn('gb', '2026-04-06').ratePerUnit, 0.55);
});

test('a trip crossing 10,000 miles is split between the bands', () => {
  const result = calculate({ country: 'GB', distance: 200, priorDistance: 9_900, date: '2026-05-01' });
  assert.deepEqual(result.parts, [
    { distance: 100, ratePerUnit: 0.55 },
    { distance: 100, ratePerUnit: 0.25 },
  ]);
  assert.equal(result.amount, 80);
});

test('IRS rates by purpose change on 1 July 2026', () => {
  assert.equal(rateOn('US', '2026-06-30').ratePerUnit, 0.725);
  assert.equal(rateOn('US', '2026-07-01').ratePerUnit, 0.76);
  assert.equal(rateOn('US', '2026-07-01', { purpose: 'medical' }).ratePerUnit, 0.235);
  assert.throws(() => rateOn('US', '2025-12-31'), RangeError);
  assert.throws(() => rateOn('DE', '2026-05-01', { purpose: 'medical' }), RangeError);
});

test('the Australian 5,000 km cap pays nothing beyond it', () => {
  const result = calculate({ country: 'AU', distance: 300, priorDistance: 4_900, date: '2026-08-01' });
  assert.equal(result.paidDistance, 100);
  assert.equal(result.amount, 91);
});

test('France prices by fiscal horsepower and adds 20% for an electric car', () => {
  assert.equal(calculate({ country: 'FR', distance: 6_000, date: '2026-03-01' }).amount, 3537);
  assert.equal(calculate({ country: 'FR', distance: 6_000, date: '2026-03-01', variant: '5cv', electric: true }).amount, 4244.4);
  assert.throws(() => rateOn('FR', '2026-03-01', { variant: '9cv' }), RangeError);
});

test('every profile has a business rate on the day it was last checked', () => {
  for (const profile of profiles) {
    const schedule = profile.rateSchedule ?? [];
    assert.deepEqual(schedule.map((p) => p.effectiveFrom), [...schedule.map((p) => p.effectiveFrom)].sort(), profile.countryCode);
    const rate = rateOn(profile.countryCode, profile.sourceUpdatedAt);
    assert.ok(rate.ratePerUnit > 0, profile.countryCode);
    assert.equal(rate.tiers.at(-1)?.upToUnits, null, profile.countryCode);
  }
});
