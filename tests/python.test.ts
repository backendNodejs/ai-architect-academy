import { test } from 'node:test';
import assert from 'node:assert/strict';
import { available, pythonCourses, groups, ids, route } from '../src/data/available';
import { assessmentTitle } from '../src/data/assessments';
import labs from '../src/data/python/labs.json';

test('Python matches the approved lesson sequence and has independent labs and assessments', () => {
  const units = pythonCourses.flatMap((c) => c.units);
  assert.equal(units.length, 34);
  assert.deepEqual(
    groups.slice(20).map((g) => g.unit.id),
    units.map((u) => u.id),
  );
  assert.deepEqual(
    ids.slice(112),
    units.flatMap((u) => u.lessons.map((_, n) => u.id + '.' + String(n + 1).padStart(2, '0'))),
  );
  assert.deepEqual(
    pythonCourses.map((c) => ids.filter((k) => k.startsWith(c.id + '.')).length),
    [68, 24, 18, 25, 15, 21, 19],
  );
  assert.equal(route(112), '#lesson/02.01.01.01');
  assert.deepEqual(Object.keys(labs).sort(), [...units, ...pythonCourses].map((x) => x.id).sort());
  for (const [id, lab] of Object.entries(labs)) {
    assert.equal(Boolean(assessmentTitle(id)), id.length === 5);
    assert.match(lab.filename, /^\w+\.py$/);
    assert(lab.run.includes(lab.filename) && lab.solution && lab.starter !== lab.solution, id);
    for (const p of [lab.task, lab.check]) assert(p.length === 2 && p.every((v) => v.trim()), id);
  }
});

test('All 190 Python lessons include a solvable exercise, bilingual feedback and a linked source', () => {
  for (const { entry: e, id } of available.slice(112)) {
    assert('py' in e, id);
    const [before, key, after, out] = e.blank;
    assert(key.trim() === key && key.length > 0 && key.length <= 100 && !/[\n\r]/.test(key), id);
    assert.equal(e.command, before + key + after);
    assert(out && e.example && e.result && e.options[e.correct], id);
    assert.equal(e.options.length, 3);
    for (const lang of [0, 1]) assert.equal(new Set(e.options.map((o) => o[lang])).size, 3, id);
    for (const p of [e.goal, e.read, e.task, e.question, e.why, ...e.options])
      assert(p.length === 2 && p.every((v) => v.trim()), id);
    assert(e.source.length === 4 && e.source.every(Boolean), id);
    assert.equal(new URL(e.source[1]).protocol, 'https:');
    if (e.question[0].includes('этот файл')) assert(e.quizCode, id);
  }
});
