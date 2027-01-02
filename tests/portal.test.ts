import { test } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import Portal from '../src/components/Portal';
import Author from '../src/components/Author';
import { modules, projects } from '../src/lib/course';

const { window: w } = new JSDOM('<div id="app"></div>', {
  url: 'https://example.test/ai-architect-academy/',
});
const doc = w.document;
w.scrollTo = () => {};
Object.assign(globalThis, {
  window: w,
  document: doc,
  location: w.location,
  localStorage: w.localStorage,
  IS_REACT_ACT_ENVIRONMENT: true,
});
const root = createRoot(doc.getElementById('app')!);
const go = async (route: string) => {
  await act(async () => {
    w.history.replaceState(null, '', '#' + route);
    w.dispatchEvent(new w.HashChangeEvent('hashchange'));
  });
};
const click = async (css: string) => {
  const el = doc.querySelector<HTMLElement>(css);
  assert(el, css);
  await act(async () => {
    el.click();
  });
};
test('Two profiles and a GitHub Star link on the author page', async () => {
  await act(async () => root.render(createElement(Author)));
  assert.deepEqual(
    [...doc.links].map((el) => el.href),
    [
      'https://github.com/backendNodejs',
      'https://www.linkedin.com/in/yuriy-kim-6b732916b',
      'https://github.com/backendNodejs/ai-architect-academy',
    ],
  );
  assert.equal(doc.querySelector('.authorStar')?.textContent, 'Поблагодарить автора');
  assert.equal(doc.querySelector('.authorSky')?.getAttribute('alt'), '');
});
test('Public portal only links to the author from home. No personal data.', async () => {
  await act(async () => root.render(createElement(Portal, { key: 'public' })));
  assert.equal(doc.querySelectorAll('footer a[href="./author/"]').length, 1);
  assert.equal(doc.querySelector('.log'), null);
  for (const page of [
    'course',
    'workload',
    'outline/04.02',
    'examples',
    'labs',
    'guide',
    'projects',
    'project/capstone',
    ...modules.map((m) => 'module/' + m.id),
    ...projects.map((p) => 'project/' + p.id),
  ]) {
    await go(page);
    assert(doc.querySelector('h1'), page);
    assert(!doc.querySelector('a[href*="author"]'), page);
    assert(!doc.body.textContent?.includes('LinkedIn'));
  }
  await go('module/01');
  await click('button.choice');
  assert.equal(w.localStorage.getItem('academy.v2.progress8'), null);
});

test('Personal schedule survives remount with no owner journal or account', async () => {
  await go('workload');
  const select = doc.querySelector<HTMLSelectElement>('select[name="hours"]')!;
  assert.equal(select.value, '3');
  await act(async () => {
    select.value = '4';
    select.dispatchEvent(new w.Event('change', { bubbles: true }));
  });
  assert.equal(JSON.parse(w.localStorage.getItem('academy.v2.workload')!).hours, 4);
  assert.equal(w.localStorage.getItem('academy.v2.progress8'), null);
  await act(async () => root.render(createElement(Portal, { key: 'public2' })));
  assert.equal(doc.querySelector<HTMLSelectElement>('select[name="hours"]')?.value, '4');
  await go('home');
  assert.match(doc.querySelector('.paceCard')?.textContent ?? '', /24/);
  await go('workload');
  await click('button.link');
  assert.equal(doc.querySelector<HTMLSelectElement>('select[name="hours"]')?.value, '3');
  await go('outline/04.02');
  assert.equal(doc.querySelectorAll('.topic').length, 30);
  assert.match(doc.querySelector('h1')!.textContent!, /Apidog/);
});
test('Local preview can read bilingually, answer, record progress and navigate back', async () => {
  await go('home');
  w.localStorage.setItem(
    'academy.v2.progress',
    JSON.stringify({
      version: 1,
      days: { '2026-01-01': { lessons: ['01.01.01.01'] } },
      modules: {},
      projects: {},
    }),
  );
  await act(async () => root.render(createElement(Portal, { key: 'review', personal: true })));
  assert.equal(doc.querySelector('.hero a')?.getAttribute('href'), '#lesson/01.01.01.01');
  await go('engineering');
  assert.equal(doc.querySelectorAll('.mapLesson').length, 112);
  assert.equal(doc.querySelectorAll('.mapArea a[href^="#assessment/"]').length, 4);
  await click('.mapArea .launchInput button');
  assert.equal(w.localStorage.getItem('academy.v2.progress8'), null);
  await go('quality');
  assert.equal(doc.querySelectorAll('.mapArea a[target="_blank"]').length, 5);
  await go('home');
  assert(doc.querySelector('footer a[href="#author"]'));
  assert([365, 366].includes(doc.querySelectorAll('.cell').length));
  await go('module/23');
  const code = doc.querySelector('code')?.textContent;
  assert(code);
  await click('.tabs button:last-child');
  await click('.lang');
  assert.equal(
    doc.querySelector('h1')?.textContent,
    'RAG и поиск с учётом прав доступаRAG and retrieval pipelines',
  );
  assert.equal(doc.querySelector('code')?.textContent, code);
  assert.equal(doc.querySelectorAll('code').length, 1);
  await click('.choice:nth-of-type(2)');
  assert(doc.querySelector('.correct'));
  await click('.actions .primary');
  const j = JSON.parse(w.localStorage.getItem('academy.v2.progress8')!);
  assert.equal(j.modules['23'], 'completed');
  await go('home');
  assert.equal(doc.querySelector('.ring')?.textContent, '3%');
  assert.equal(doc.querySelector('footer a')?.textContent, 'About the author');
  await go('author');
  assert.equal(doc.querySelector('.authorStar')?.textContent, 'Thank the author');
  assert.equal(doc.querySelector('main')?.lang, 'en');
  await act(async () => root.unmount());
});
