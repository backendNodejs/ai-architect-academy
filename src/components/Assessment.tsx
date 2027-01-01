import React from 'react';
import { ArrowLeft, ArrowRight, ClipboardCheck } from 'lucide-react';
import type { Translate } from '../lib/course';
import { courses, sequence, routeFor } from '../lib/workload';
import { activeCourses, ids, route, courseLabel } from '../data/available';
import { assessmentRoute, assessmentTitle } from '../data/assessments';
import { Lab } from './Workshop';
import { parallelText, ReadingTabs, type ReadingProps } from './Reading';

export function Assessment({ id, t, mode, changeMode }: ReadingProps & { id: string; t: Translate }) {
  const course = courses.find((c) => c.id === id);
  if (!course)
    return (
      <a className="link heading" href="#course">
        {t('Открыть программу', 'View curriculum')}
      </a>
    );
  const name = assessmentTitle(id);
  const pair = parallelText(mode);
  const last = ids.indexOf(ids.filter((key) => key.startsWith(id + '.')).at(-1) ?? '');
  const pos = sequence.findIndex((x) => x.id === id);
  const next = pos >= 0 ? sequence[pos + 1] : undefined;
  const nextLesson = last >= 0 ? ids[last + 1] : undefined;
  return (
    <div className="launch assessmentPage">
      <div className="heading flex split wrap">
        <a href={routeFor(id)} className="link">
          <ArrowLeft />
          {t('К плану курса', 'Course outline')}
        </a>
        {name && <ReadingTabs mode={mode} changeMode={changeMode} />}
      </div>
      <div className="launchLayout">
        <aside className="card stack">
          <b>
            {name
              ? t('Итоговые работы модуля ' + id.slice(0, 2), 'Module ' + id.slice(0, 2) + ' assessments')
              : t('Разделы курса', 'Course units')}
          </b>
          <div
            className="assessmentList"
            role="navigation"
            aria-label={t('Навигация по программе', 'Curriculum navigation')}
          >
            {name
              ? activeCourses
                  .filter((c) => c.id.slice(0, 2) === id.slice(0, 2))
                  .map((c) => (
                    <a
                      key={c.id}
                      href={assessmentRoute(c.id)}
                      aria-current={c.id === id ? 'page' : undefined}
                    >
                      <small>{c.id}</small>
                      {t(...courseLabel(c.id))}
                    </a>
                  ))
              : course.units.map((u) => (
                  <a key={u.id} href={'#outline/' + u.id} lang="ru">
                    <small>{u.id}</small>
                    {u.title}
                  </a>
                ))}
          </div>
        </aside>
        <div className="stack">
          <section className="card stack">
            <div className="flex wrap">
              <span className="tag">
                <ClipboardCheck />
                {id} · {t('Итоговая работа', 'Course assessment')}
              </span>
              {!name && (
                <small>
                  {t('Пока доступно краткое задание на русском языке', 'Brief available in Russian only')}
                </small>
              )}
            </div>
            <h1>{name ? pair(name) : <span lang="ru">{course.title}</span>}</h1>
            {!name && <p lang="ru">{course.check}</p>}
          </section>
          {name && <Lab id={id} t={t} pair={pair} />}
          <div className="flex wrap split">
            {last >= 0 && (
              <a href={route(last)} className="link">
                <ArrowLeft />
                {t('Последний урок', 'Last lesson')}
              </a>
            )}
            {next && nextLesson?.startsWith(next.id + '.') ? (
              <a className="primary" href={route(last + 1)}>
                {t('Следующий курс', 'Next course')} · {next.id}
                <ArrowRight />
              </a>
            ) : name ? (
              <a className="primary" href="#projects">
                {t('К проектам', 'Projects')}
                <ArrowRight />
              </a>
            ) : next ? (
              <a className="link" href={routeFor(next.id)}>
                {t('Далее', 'Next')} · {next.id}
                <ArrowRight />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
