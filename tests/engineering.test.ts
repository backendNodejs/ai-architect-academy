import { test } from 'node:test';
import assert from 'node:assert/strict';
import { available, ids, engineering, groups } from '../src/data/available';
import records from '../src/data/labs.json';
import { initial, record } from '../src/lib/progress';
import { finished } from '../src/components/FirstLaunch';

test('Module 01 maps one-to-one to all planned lessons, unit labs and assessments', () => {
  assert.deepEqual(
    engineering.map((c) => ids.filter((id) => id.startsWith(c.id + '.')).length),
    [44, 26, 22, 20],
  );
  assert.equal(groups.length, 54);
  assert.deepEqual(
    ids.filter((id) => id.startsWith('01.')),
    engineering.flatMap((c) =>
      c.units.flatMap((u) => u.lessons.map((_, n) => u.id + '.' + String(n + 1).padStart(2, '0'))),
    ),
  );
  assert.deepEqual(
    Object.keys(records).sort(),
    [...groups.slice(2, 20).map((g) => g.unit.id), ...engineering.map((c) => c.id)].sort(),
  );
  for (const lab of Object.values(records)) {
    assert(lab.setup && lab.solution && lab.task.length === 2 && lab.check.length === 2);
  }
});
test('Every exercise has a complete solution, feedback, parallel reading and an independent variation', () => {
  const data = available.slice(14, 112);
  assert.equal(data.length, 98);
  for (const { entry: e, id } of data) {
    assert('transfer' in e, id);
    const [left, key, right, expected] = e.blank;
    assert(key.trim() === key && key && expected, id);
    assert.equal(left + key + right, e.command, id);
    assert.equal(e.options.length, 3, id);
    assert(e.options[e.correct], id);
    assert(e.source.length === 4 && e.source.every(Boolean), id);
    assert.equal(new URL(e.source[1]).protocol, 'https:');
    for (const pair of [
      e.goal,
      ...e.theory,
      e.read,
      e.task,
      e.hint,
      e.question,
      e.why,
      ...e.options,
      ...e.transfer,
    ]) {
      assert(pair.length === 2 && pair.every((s) => s.trim()), id);
    }
  }
});
test('Module quiz history accepts all new IDs and keeps the original fourteen', () => {
  const date = '2027-01-01';
  const j = ids.reduce((state, id) => record(state, { type: 'lesson', id, score: 100 }, date), initial());
  assert.deepEqual([...finished(j)], ids);
  assert.equal(j.days[date].quizAttempts.length, 302);
});
