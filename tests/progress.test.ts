import { test } from 'node:test';
import assert from 'node:assert/strict';
import { initial, record, activityLevel, dates, streak, completed } from '../src/lib/progress';
import { modules, projects, limits, stageFor } from '../src/lib/course';

test('Course coverage and source links', () => {
  assert.equal(modules.length, 34);
  assert.equal(projects.length, 12);
  assert.equal(limits.length - 1, 8);
  assert.equal(stageFor('23'), 4);
  for (const [index, m] of modules.entries()) {
    assert.equal(+m.id, index + 1);
    assert(m.task[0] && m.task[1]);
    assert(m.refs.length);
    for (const url of m.refs) assert.equal(new URL(url).protocol, 'https:');
  }
});
test('Calendar has one cell per day and four activity levels', () => {
  assert.equal(dates(2027).length, 365);
  assert.equal(dates(2028).length, 366);
  assert.deepEqual([0, 1, 29, 30, 59, 60, 119, 120].map(activityLevel), [0, 1, 1, 2, 2, 3, 3, 4]);
});
test('Journal starts private and empty and does not double count completed modules', () => {
  const base = initial(),
    date = '2027-01-03';
  assert.deepEqual(base.sharing, { calendar: false, quizScores: false, projectIds: [], capstone: false });
  const finish = { type: 'modules', id: '01', value: 'completed' } as const;
  let j = record(record(base, finish, date), finish, date);
  j = record(j, { type: 'quiz', id: '01', score: 100 }, date);
  assert.equal(completed(j.modules), 1);
  assert.deepEqual(j.days[date].lessons, ['01']);
  assert.deepEqual(j.days[date].exercises, ['01']);
  assert.equal(j.days[date].quizAttempts[0].scorePercent, 100);
  assert.deepEqual(base, initial());
});
test('Dates, maximum time and streak across years', () => {
  let j = initial();
  const add = (date: string, minutes: number) => record(j, { type: 'time', date, minutes }, '2027-01-01');
  j = add('2026-12-31', 90);
  j = add('2027-01-01', 90);
  j = add('2027-01-01', 10);
  assert.equal(streak(j.days, '2027-01-01'), 2);
  assert.equal(j.days['2027-01-01'].minutes, 100);
  for (const d of ['2027-01-02', '2026-02-29']) assert.throws(() => add(d, 10));
  for (const n of [0, 1.5, -1, 1341]) assert.throws(() => add('2027-01-01', n));
});
import { guestJournal } from '../src/lib/visibility';
test('All combinations of sharing flags hide unselected results including calendar details', () => {
  const date = '2027-01-03';
  let j = record(initial(), { type: 'time', date, minutes: 120 }, date);
  j = record(j, { type: 'quiz', id: '23', score: 100 }, date);
  for (const id of ['02', '05', '10', '08'])
    j = record(j, { type: 'projects', id, value: 'completed' }, date);
  for (let mask = 0; mask < 8; mask++) {
    j.sharing.calendar = !!(mask & 1);
    j.sharing.quizScores = !!(mask & 2);
    j.sharing.projectIds = mask & 4 ? ['02', '05', '08', '10'] : [];
    const guest = guestJournal(j);
    assert.equal(guest.days[date]?.minutes || 0, mask & 1 ? 120 : 0);
    assert.equal(guest.days[date]?.quizAttempts.length || 0, mask & 2 ? 1 : 0);
    assert.deepEqual(Object.keys(guest.projects), mask & 4 ? ['08'] : []);
    assert.deepEqual(guest.days[date]?.projects ?? [], (mask & 5) === 5 ? ['08'] : []);
  }
});
