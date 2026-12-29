import { test } from 'node:test';
import { strict as assert } from 'node:assert';
import { base, calc, core, courses, parseWorkload, sequence, total, routeFor } from '../src/lib/workload';
test('The workload model exactly covers the agreed main curriculum', () => {
  assert.equal(core.length, 62);
  assert.equal(courses.length - core.length, 12);
  const units = core.flatMap((c) => c.units);
  assert.equal(units.length, 223);
  assert.equal(units.flatMap((u) => u.lessons).length, 1095);
  assert.equal(units.find((u) => u.id === '04.02.02')?.lessons.length, 8);
  assert.equal(total, 1518);
  assert.equal(sequence.length, 75);
  for (const c of core) assert.equal(c.hours, sequence.find((x) => x.id === c.id)?.hours);
  assert.equal(routeFor('14'), '#project/capstone');
  assert.equal(routeFor('P01'), '#project/01');
  assert.equal(routeFor('04.02'), '#outline/04.02');
});
test('Forecast tracks weeks, capacity, start date, and speed', () => {
  const b = calc(base);
  assert.deepEqual([b.weekly, b.annual, b.n, b.p, b.next?.id, b.next?.left], [18, 864, 38, 6, 'P07', 3]);
  assert.equal(b.finish.toISOString().slice(0, 7), '2028-10');
  assert.equal(
    calc({ ...base, start: '2027-03' })
      .finish.toISOString()
      .slice(0, 7),
    '2028-12',
  );
  const full = calc({ ...base, weeks: 52 });
  assert.equal(full.annual, 936);
  assert.equal(full.next?.id, '09.04');
  assert.equal(calc({ ...base, hours: 6 }).next, undefined);
  assert.ok(calc({ ...base, pace: 80 }).months < b.months);
  assert.ok(calc({ ...base, pace: 120 }).months > b.months);
});
test('Invalid saved values fall back to the default schedule', () => {
  for (const item of [
    null,
    '',
    '{',
    ...[
      { hours: 0 },
      { hours: -1 },
      { hours: 0.1 },
      { days: 8 },
      { weeks: 0 },
      { pace: 0 },
      { start: '2027-16' },
    ].map((x) => JSON.stringify({ ...base, ...x })),
  ])
    assert.deepEqual(parseWorkload(item), base);
});
