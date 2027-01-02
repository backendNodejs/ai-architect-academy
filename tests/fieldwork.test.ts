import { test } from 'node:test';
import assert from 'node:assert/strict';
import { available, ids } from '../src/data/available';
import { fieldwork, attribution } from '../src/components/Fieldwork';
import { matchPractice } from '../src/lib/practice';

test('Each lesson has a purpose, a workplace, a walk-through, an attributed reference and a variation', () => {
  assert.deepEqual(Object.keys(fieldwork), ids);
  for (const { entry, id } of available) {
    const row = fieldwork[id];
    assert(['browser', 'file', 'case', 'shell'].includes(row.kind));
    const transfer = 'transfer' in entry ? entry.transfer : row.variation;
    assert.ok(transfer && transfer.length === 2, id);
    for (const pair of [row.purpose, row.walk, ...transfer]) {
      assert(pair.length === 2 && pair.every((s) => s.trim().length > 0), id);
    }
    assert.equal(new URL(entry.source[1]).protocol, 'https:');
    assert.ok(attribution(entry.source[1]));
    if (row.kind === 'case') assert(!row.run && !row.setup, id);
    if (row.kind === 'file') {
      assert(row.run?.includes('\n' + entry.example + '\nEND_DEMO\n'), id);
      assert.match(row.run!, /bash [a-z]+\.sh/);
    }
    if (row.setup) assert.doesNotMatch(row.setup, /https?:\/\/|git@|sudo |--global/);
  }
});
test('98 fill exercises accept a fragment and the complete answer with LF or CRLF', () => {
  let count = 0;
  for (const { entry, id } of available) {
    if (!('blank' in entry)) continue;
    count++;
    assert(matchPractice(entry.blank[1], entry.blank, 'shell'), id);
    assert(matchPractice(entry.command, entry.blank, 'shell'), id);
    assert(matchPractice(entry.command.replace(/\n/g, '\r\n') + '\r\n', entry.blank, 'shell'), id);
    assert.equal(matchPractice('$ ' + entry.command, entry.blank, 'shell'), null, id);
    assert.equal(matchPractice('wrong answer', entry.blank, 'shell'), null, id);
  }
  assert.equal(count, 98);
});
