import { test } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { courses } from '../src/lib/workload';
import { activeCourses, ids } from '../src/data/available';
import { assessmentTitle, assessmentRoute } from '../src/data/assessments';
import pyLabs from '../src/data/python/labs.json';
import records from '../src/data/labs.json';

test('Each complete course has a named independent assessment outside the 302 lesson IDs', () => {
  const courseIds = courses.map((c) => c.id);
  assert.deepEqual(
    courseIds.filter((id) => Object.hasOwn(records, id) || Object.hasOwn(pyLabs, id)),
    courseIds.filter(assessmentTitle),
  );
  assert.deepEqual(
    courseIds.filter(assessmentTitle),
    activeCourses.map((c) => c.id),
  );
  assert.equal(ids.length, 302);
  assert.equal(new Set(courseIds.map(assessmentRoute)).size, courses.length);
});

test('Course outlines, search, last lessons and standalone assessment pages share the same links', async () => {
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
  const one = (s: string) => {
    const el = doc.querySelector<HTMLElement>(s);
    assert(el, s);
    return el;
  };
  const href = (s: string) => one(s).getAttribute('href');
  try {
    await act(async () => root.render(createElement(Portal, { personal: false })));
    for (const c of courses) {
      const target = assessmentRoute(c.id);
      await go('#outline/' + c.id);
      assert.equal(href('.outline > .assessmentEntry'), target);
      assert.equal(doc.querySelectorAll('.outline details .assessmentEntry').length, 0);
      if (!assessmentTitle(c.id)) {
        await go(target);
        assert.equal(one('.assessmentPage section p').textContent, c.check);
        assert.equal(doc.querySelector('.realLab'), null);
        continue;
      }
      const last = ids.filter((k) => k.startsWith(c.id + '.')).at(-1)!;
      await go('#lesson/' + last);
      assert.equal(href('.launch .primary'), target);
      assert.equal(doc.querySelectorAll('.realLab').length, 1);
      await go(target);
      assert.equal(href('.assessmentPage .heading a'), '#outline/' + c.id);
      assert.equal(href('.assessmentList [aria-current]'), target);
      assert.equal(doc.querySelectorAll('.assessmentList a').length, c.id.startsWith('01.') ? 4 : 7);
      assert.equal(doc.querySelectorAll('.realLab').length, 1);
      assert.equal(
        href('.assessmentPage .primary'),
        ids[ids.indexOf(last) + 1] ? '#lesson/' + ids[ids.indexOf(last) + 1] : '#projects',
      );
      assert.equal(doc.querySelectorAll('.launchQuiz').length, 0);
      await act(async () => one('.tabs button:nth-child(2)').click());
      assert.equal(one('.assessmentPage h1 .paired').textContent, assessmentTitle(c.id)![1]);
      if (c.id.startsWith('01.'))
        assert.equal(one('.realLab > .launchCode pre code').textContent?.includes('pwd'), true);
      else assert.equal(doc.querySelectorAll('.realLab a[download]').length, 2);
      if (c.id === '01.04') assert.match(one('.gitlabExport').textContent!, /MR !7/);
    }
    await go('#course');
    const input = one('input[type=search]');
    await act(async () => {
      Object.getOwnPropertyDescriptor(w.HTMLInputElement.prototype, 'value')!.set!.call(
        input,
        'Итоговая работа Bash',
      );
      input.dispatchEvent(new w.Event('input', { bubbles: true }));
    });
    assert.equal(href('.catalog a.item'), '#assessment/01.02');
    assert.equal(w.localStorage.getItem('academy.v2.progress'), null);
  } finally {
    await act(async () => root.unmount());
    w.close();
  }
});
