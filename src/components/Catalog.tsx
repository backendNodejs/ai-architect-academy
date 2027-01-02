import { MapLinks, Linkage } from './Engineering';
import { assessmentRoute, assessmentTitle } from '../data/assessments';
import { ids, groups, title } from '../data/available';
import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronRight, GraduationCap, Search, ClipboardCheck } from 'lucide-react';
import type { Translate } from '../lib/course';
import { directions, courses, sequence, sampleIds, routeFor, type Workload } from '../lib/workload';
import { PaceCard } from './Workload';
const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/ё/g, 'е')
    .replace(/1c/g, '1с')
    .replace(/апидог/g, 'apidog')
    .replace(/бруно/g, 'bruno')
    .trim();
const content = (u: (typeof courses)[number]['units'][number]) =>
  norm([u.id, u.title, u.practice, ...u.lessons].join(' '));
const lessonNumber = (id: string, i: number) => id + '.' + String(i + 1).padStart(2, '0');
export function Catalog({ t, plan }: { t: Translate; plan: Workload }) {
  const [query, search] = useState(''),
    q = norm(query);
  const finalSearch = q.match(
    /^(?:итогов(?:ая|ые|ую)?(?: работ[аыу]?)?|(?:course )?assessments?)(?: (.*))?$/,
  );
  const matches = directions.map((g) => {
    const group = norm(g.ru + ' ' + g.en).includes(q) || q === g.id.toLowerCase();
    const found = courses
      .filter((c) => c.id.startsWith(g.id + '.'))
      .map((c) => {
        const assignment = assessmentTitle(c.id);
        if (finalSearch) {
          const term = finalSearch[1] || '';
          return norm([c.id, c.title, ...(assignment ?? [])].join(' ')).includes(term)
            ? { c, unit: null, final: true, assignment }
            : null;
        }
        const direct =
          group || norm([c.title, c.skill, c.check].join(' ')).includes(q) || c.id.toLowerCase() === q;
        const unit = direct
          ? null
          : c.units.find(
              (u) =>
                content(u).includes(q) || u.lessons.some((l, i) => lessonNumber(u.id, i).toLowerCase() === q),
            );
        return direct || unit
          ? { c, unit, final: false, assignment }
          : assignment && norm(assignment.join(' ')).includes(q)
            ? { c, unit: null, final: true, assignment }
            : null;
      })
      .filter(Boolean);
    return found.length ? (
      <details className="card" key={g.id + q} open={!!q || g.id === '01'}>
        <summary>
          <span className="index">{g.id}</span>
          {t(g.ru, g.en)} <small> · {found.length}</small>
        </summary>
        {found.map(
          (x) =>
            x && (
              <a
                className="item"
                href={x.final ? assessmentRoute(x.c.id) : '#outline/' + (x.unit?.id || x.c.id)}
                key={x.c.id}
              >
                <b className="tag">{x.c.id}</b>
                <span className="fill" lang="ru">
                  {x.final ? t('Итоговая работа · ', 'Course assessment · ') : ''}
                  {x.c.title}
                  <small>
                    {x.final
                      ? x.assignment
                        ? t(...x.assignment)
                        : t('Краткое задание', 'Brief')
                      : x.unit
                        ? x.unit.id + ' · ' + x.unit.title
                        : x.c.units.length + t(' мод.', ' modules') + ' · ' + x.c.hours + t(' ч', ' h')}
                  </small>
                </span>
                <ChevronRight />
              </a>
            ),
        )}
      </details>
    ) : null;
  });
  const diploma = !q || norm('диплом capstone 14').includes(q);
  return (
    <>
      <div className="heading flex split wrap">
        <h1>{t('Программа AI Engineer', 'AI Engineer curriculum')}</h1>
        <label className="search">
          <Search />
          <input
            type="search"
            aria-label={t('Поиск', 'Search')}
            placeholder={t('Тема или номер курса', 'Topic or course number')}
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </label>
      </div>
      <div className="stack catalog">
        <p>
          {t(
            '62 курса · 223 модуля · 1 095 тем. Отдельно доступны 12 факультативов. В модуле 01 доступны все 112 уроков. Для остальных модулей пока доступны планы.',
            '62 courses · 223 modules · 1,095 planned topics. Plus 12 electives. Outlines are in Russian. All 112 lessons in module 01 are available. Other modules are outlines.',
          )}
        </p>
        <PaceCard t={t} plan={plan} />
        {matches}
        {diploma && (
          <a className="card flex" href="#project/capstone">
            <GraduationCap />
            <b className="fill">{t('14 · Дипломный проект', '14 · Capstone')}</b>
            <ChevronRight />
          </a>
        )}
        {!matches.some(Boolean) && !diploma && (
          <p>
            {t('Нет совпадений. Попробуйте «Apidog» или «01.01».', 'No matches. Try “Apidog” or “01.01”.')}
          </p>
        )}
        <a className="link" href="#examples">
          {t('Демонстрационные задания версии 0.2', 'Practice previews from version 0.2')}
          <ArrowRight />
        </a>
      </div>
    </>
  );
}
export function Outline({ t, id }: { t: Translate; id: string }) {
  const c = courses.find((x) => x.id === id.split('.').slice(0, 2).join('.'));
  if (!c)
    return (
      <a className="link heading" href="#course">
        {t('Открыть программу', 'View curriculum')}
      </a>
    );
  const assignment = assessmentTitle(c.id);
  const sample = sampleIds[c.id];
  const pos = sequence.findIndex((x) => x.id === c.id);
  const next = pos >= 0 ? sequence[pos + 1] : null;
  const linked = pos >= 0 ? sequence.slice(pos + 1, pos + 3).filter((s) => s.id.startsWith('P')) : [];
  return (
    <>
      <div className="heading flex split wrap">
        <a className="link" href="#course">
          <ArrowLeft />
          {t('Все курсы', 'All courses')}
        </a>
        <a className="link" href="#workload">
          {t('Настроить нагрузку', 'Adjust schedule')}
          <ArrowRight />
        </a>
      </div>
      <div className="stack outline">
        <section className="card stack">
          <div className="flex wrap">
            <span className="tag">{c.id}</span>
            <small>
              {c.hours}
              {t(' ч по базовому плану', ' h at baseline')}
            </small>
            <span className="tag">{t('План курса · RU', 'Course outline · RU')}</span>
          </div>
          <h1 lang="ru">{c.title}</h1>
          {assignment && (
            <>
              <MapLinks t={t} />
              <Linkage t={t} id={c.id} />
            </>
          )}
          <p lang="ru">{c.skill}</p>
          <a className="link" href={assessmentRoute(c.id)}>
            <ClipboardCheck />
            {t('Итоговая работа', 'Course assessment')}
            <ArrowRight />
          </a>
          <div className="flex wrap">
            <small>{t('До начала', 'Prerequisites')}</small>
            {c.need.length ? (
              c.need.map((x) => (
                <a key={x} className="link" href={routeFor(x)}>
                  {x} · {courses.find((y) => y.id === x)?.title}
                </a>
              ))
            ) : (
              <b>{t('С нуля', 'No prior knowledge')}</b>
            )}
          </div>
        </section>
        <div className="flex split wrap">
          <h2>{t('Темы и практика', 'Topics and practice')}</h2>
          <small>
            {ids.some((key) => key.startsWith(c.id + '.'))
              ? t('Доступны все уроки', 'All lessons available') +
                ' · ' +
                c.units.reduce((n, u) => n + u.lessons.length, 0)
              : t('Полные уроки ещё готовятся', 'Full lessons in preparation')}
          </small>
        </div>
        {c.units.map((u, j) => (
          <details
            className="card"
            key={u.id}
            open={id === u.id || (id === c.id && j === 0)}
            ref={(e) => {
              if (e && id === u.id) e.scrollIntoView?.({ block: 'nearest' });
            }}
          >
            <summary>
              <span className="index">{u.id}</span>
              <span>{t(u.title, groups.find((g) => g.unit.id === u.id)?.en ?? u.title)}</span>
            </summary>
            <div>
              {u.lessons.map((l, i) =>
                ids.includes(lessonNumber(u.id, i)) ? (
                  <a key={i} href={'#lesson/' + lessonNumber(u.id, i)} className="topic openLesson">
                    <small>{lessonNumber(u.id, i)}</small>
                    <span className="fill">{t(...title(ids.indexOf(lessonNumber(u.id, i))))}</span>
                    <ArrowRight />
                  </a>
                ) : (
                  <div className="topic" key={i}>
                    <small>{lessonNumber(u.id, i)}</small>
                    <span>{l}</span>
                  </div>
                ),
              )}
            </div>
            <p className="exercise">
              <b>{t('Практика', 'Practice')}</b> · <span lang="ru">{u.practice}</span>
              {assignment && (
                <a className="link" href={'#lesson/' + lessonNumber(u.id, u.lessons.length - 1)}>
                  {t(' Открыть последний урок с практикой', ' Open last lesson with practice')} →
                </a>
              )}
            </p>
            {!!u.refs.length && (
              <div className="flex wrap">
                {u.refs.map(([name, href]) => (
                  <a className="link" key={href} href={href} rel="noreferrer" target="_blank">
                    {name} ↗
                  </a>
                ))}
              </div>
            )}
          </details>
        ))}
        <a className="card assessmentEntry flex" href={assessmentRoute(c.id)}>
          <span className="tag">
            <ClipboardCheck />
          </span>
          <span className="fill stack">
            <b>
              {t('Итоговая работа', 'Course assessment')} · {c.id}
            </b>
            {assignment ? (
              <span>{t(...assignment)}</span>
            ) : (
              <small>{t('Краткое задание · RU', 'Brief · RU')}</small>
            )}
          </span>
          <ArrowRight />
        </a>
        {sample && (
          <a className="link" href={'#module/' + sample}>
            {t('Демонстрационный пример с тестом', 'Sample exercise and quiz')}
            <ArrowRight />
          </a>
        )}
        {linked.map((x) => (
          <a className="link" key={x.id} href={routeFor(x.id)}>
            {x.id} · {x.name}
            <ArrowRight />
          </a>
        ))}
        {next && !linked.length && (
          <a href={routeFor(next.id)} className="link">
            {t('Далее', 'Next')} · {next.name}
            <ArrowRight />
          </a>
        )}
      </div>
    </>
  );
}
