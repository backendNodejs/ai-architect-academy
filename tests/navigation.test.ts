import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ids, available, route, title } from '../src/data/available';
import { navigationLessons, academy, home } from '../src/data/navigation';
import { completion, runLine, steps } from '../src/lib/navigationShell';

test('Stable lesson links, all engineering units and matching titles', () => {
  assert.equal(ids.length, 302);
  assert.equal(new Set(ids).size, 302);
  assert.equal(route(6), '#lesson/01.01.01.07');
  assert.equal(route(7), '#lesson/01.01.02.01');
  assert.equal(title(13)[0], 'История и автодополнение');
  for (const { group, index, entry } of available) {
    assert(group.unit.lessons[index]);
    assert(entry.options[entry.correct]);
    assert(entry.source[1].startsWith('https://'));
  }
});
test('Every exercise can be completed using the solution and the keyboard controls', () => {
  navigationLessons.forEach((lesson, i) => {
    let step = 0;
    let cwd = lesson.start;
    const lines = i === 6 ? ['ls data/', 'ls data/'] : lesson.command.split('\n');
    for (const line of lines) {
      const event = runLine(cwd, line);
      if ('error' in event) assert.fail(line);
      if (event.cmd === 'cd') cwd = event.to;
      if (
        steps[i][step].match({ ...event, completed: i === 6 && step === 0, recalled: i === 6 && step === 1 })
      )
        step++;
    }
    assert.equal(step, steps[i].length, lesson.title);
  });
});
test('Virtual filesystem respects paths, quoted spaces and dot files', () => {
  const run = (cmd: string) => {
    const event = runLine(academy, cmd);
    if ('error' in event) assert.fail(cmd);
    return event;
  };
  assert.equal(run('cd').to, home);
  assert.equal(run('cd ~/academy/./data/../models/').to, academy + '/models');
  for (const cmd of ['cd "My Notes"', "cd 'My Notes'", 'cd My\\ Notes'])
    assert.equal(run(cmd).to, academy + '/My Notes');
  assert.deepEqual(runLine(academy, 'cd My Notes'), { error: 'arguments' });
  assert.deepEqual(runLine(academy, 'cd Data'), { error: 'missing' });
  assert.deepEqual(runLine(academy, 'cd data/train.csv'), { error: 'file' });
  assert.deepEqual(runLine(academy, 'cd "My Notes'), { error: 'quote' });
  assert.deepEqual(runLine(academy, 'cd unknown/..'), { error: 'missing' });
  assert.equal(run('cd /../../').to, '/');
  assert.doesNotMatch(run('ls').output, /\.env/);
  assert.match(run('ls -a').output, /\.env/);
  assert.deepEqual(runLine(academy, 'pwd; ls'), { error: 'command' });
  assert.equal(completion(academy, 'ls da'), 'ls data/');
  assert.equal(completion(academy, 'cd My'), 'cd My\\ Notes/');
  assert.equal(completion(academy, 'cd abc'), null);
});
