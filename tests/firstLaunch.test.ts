import { test } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { ids, lessons, responses, route, unit } from '../src/data/firstLaunch';
import { initial, record } from '../src/lib/progress';

test('First launch matches the seven approved topics, with simulator responses and sources', () => {
  assert.equal(ids.length, 7);
  assert.equal(lessons.length, unit.lessons.length);
  lessons.forEach((l, i) => {
    assert.equal(ids[i], '01.01.01.0' + (i + 1));
    assert.equal(route(i), '#lesson/' + ids[i]);
    assert.ok(responses[l.command]);
    assert.ok(responses[l.example]);
    assert.ok(l.options[l.correct]);
    assert.equal(new URL(l.source[1]).protocol, 'https:');
    assert.ok(l.theory.every((pair) => pair.every((v) => v.length > 30)));
  });
});
test('Retries retain scores and count a completed lesson just once per day', () => {
  const date = '2027-01-02';
  let j = initial();
  for (const score of [0, 100, 100] as const) j = record(j, { type: 'lesson', id: ids[1], score }, date);
  assert.deepEqual(
    j.days[date].quizAttempts.map((q) => q.scorePercent),
    [0, 100, 100],
  );
  assert.deepEqual(j.days[date].lessons, [ids[1]]);
  assert.deepEqual(j.days[date].exercises, [ids[1]]);
  assert.deepEqual(j.modules, {});
  assert.equal(j.days[date].minutes, 0);
});
test('First launch accepts the practice command, supports a retry and resumes from home', async () => {
  const { window: w } = new JSDOM('<div id="app"></div>', { url: 'https://example.test/academy/' });
  const doc = w.document;
  w.scrollTo = () => {};
  Object.assign(globalThis, {
    window: w,
    document: doc,
    location: w.location,
    localStorage: w.localStorage,
    IS_REACT_ACT_ENVIRONMENT: true,
  });
  const { act, createElement } = await import('react');
  const { createRoot } = await import('react-dom/client');
  const Portal = (await import('../src/components/Portal')).default;
  const root = createRoot(doc.getElementById('app')!);
  const go = async (hash: string) => {
    await act(async () => {
      w.history.replaceState(null, '', hash);
      w.dispatchEvent(new w.HashChangeEvent('hashchange'));
    });
  };
  const one = (selector: string) => {
    const el = doc.querySelector<HTMLElement>(selector);
    assert(el, selector);
    return el;
  };
  const click = async (selector: string) => {
    await act(async () => one(selector).click());
  };
  const submit = async (value: string) => {
    const el = one('#bashInput');
    await act(async () => {
      Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype, 'value')!.set!.call(el, value);
      el.dispatchEvent(new w.Event('input', { bubbles: true }));
    });
    await click('.launchInput button');
  };
  await act(async () => root.render(createElement(Portal, { personal: true })));
  await go('#outline/01.01');
  assert.equal(doc.querySelectorAll('.openLesson').length, 7);
  await go(route(0));
  await click('.tabs button:nth-child(2)');
  assert(one('article h1 .paired'));
  await submit('$ uname -s');
  assert.equal(doc.querySelector('.launchQuiz'), null);
  await submit('uname  -s');
  await click('.answer');
  assert(one('.wrong'));
  await click('.retry');
  await click('.answer:nth-of-type(2)');
  assert(one('.correct'));
  await go('#home');
  assert.equal(one('.hero a').getAttribute('href'), route(1));
  assert.equal(one('.lower .item').getAttribute('href'), route(0));
  assert.equal(one('.demoSummary .ring').textContent, '0%');
  await go('#tests');
  assert.match(one('main').textContent!, /100%/);
  await go(route(6));
  assert(one('.realLab'));
  await act(async () => root.unmount());
  w.close();
});
