import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Download, Check, FlaskConical } from 'lucide-react';
import {
  type Item,
  type Mode,
  type Translate,
  stageFor,
  stages,
  topics,
  modules,
  environments,
} from '../lib/course';
import { lessons } from '../data/lessons';
import { download, pad, type Journal, type Action, type Status } from '../lib/progress';
export function External({ url, label }: { url: string; label: string }) {
  return (
    <a className="link" href={url} target="_blank" rel="noreferrer">
      {label}
      <ArrowUpRight />
    </a>
  );
}
type Props = {
  t: Translate;
  mode: Mode;
  changeMode: (mode: Mode) => void;
  item: Item;
  isProject: boolean;
  journal: Journal;
  save?: (act: Action) => void;
};
export default function Study({ item, t, mode, changeMode, isProject, journal, save }: Props) {
  const [answer, setAnswer] = useState(-1);
  const id = item.id,
    cap = id === 'capstone',
    lesson = isProject ? null : lessons[id];
  const kind = cap ? 'capstone' : isProject ? 'projects' : 'modules',
    status = cap ? journal.capstone : ((isProject ? journal.projects : journal.modules)[id] ?? 'not_started');
  const progress = (value: Status) => save?.({ type: kind, id, value });
  const lab = isProject
    ? cap
      ? 2
      : [3, 4, 5, 6, 7, 9].includes(Number(id))
        ? 1
        : 0
    : Number(id) >= 9 && Number(id) <= 21 && id !== '12'
      ? 1
      : 0;
  const source = environments[lab];
  const pair = (p: string[]) => (
    <span className="pair">
      {mode !== 'en' && <span lang="ru">{p[0]}</span>}
      {mode !== 'ru' && (
        <span lang="en" className={mode === 'both' ? 'paired' : ''}>
          {p[1]}
        </span>
      )}
    </span>
  );
  const title = (ru: string, en: string) => (mode === 'both' ? ru + ' / ' + en : mode === 'en' ? en : ru);
  return (
    <div className="study">
      <div className="flex split wrap heading">
        <a className="link" href={isProject ? '#projects' : '#examples'}>
          <ArrowLeft />
          {isProject ? t('Проекты', 'Projects') : t('Демонстрационные задания', 'Sample exercises')}
        </a>
        <div className="tabs flex" aria-label={t('Язык материала', 'Reading language')}>
          {(['ru', 'en', 'both'] as const).map((v, i) => (
            <button key={v} aria-pressed={mode === v} onClick={() => changeMode(v)}>
              {['RU', 'EN', 'RU + EN'][i]}
            </button>
          ))}
        </div>
      </div>
      <article className="card stack">
        <div className="flex wrap">
          <span className="tag">
            {cap
              ? t('Итоговая работа', 'Final project')
              : (isProject ? t('Проект ', 'Project ') : t('Пример ', 'Sample ')) + id}
          </span>
          {!isProject && <small>{t(...stages[stageFor(id)])}</small>}
        </div>
        <h1>{pair(item.title)}</h1>
        {lesson && (
          <>
            <h2>{title('Цель', 'Goal')}</h2>
            {pair(lesson.goal)}
            {pair(lesson.explain)}
          </>
        )}
        {!!item.refs.length && (
          <>
            <h2>{title('Первоисточники', 'Sources')}</h2>
            <div className="flex wrap refs">
              {item.refs.map((url, i) => (
                <External
                  key={url}
                  url={url}
                  label={i + 1 + '. ' + new URL(url).hostname.replace(/^www\./, '')}
                />
              ))}
            </div>
          </>
        )}
        {lesson && (
          <>
            <div className="flex split wrap">
              <h2>{title('Пример', 'Example')}</h2>
              <button className="link" onClick={() => download(lesson.file, lesson.code + '\n')}>
                <Download />
                {lesson.file}
              </button>
            </div>
            <pre translate="no">
              <code>{lesson.code}</code>
            </pre>
            <h2>{title('Проверка примера', 'Try it')}</h2>
            {pair(lesson.trial)}
            {id === '01' && (
              <pre translate="no">
                <code>{'INFO started\nERROR timeout\nINFO previous ERROR'}</code>
              </pre>
            )}
          </>
        )}
        <h2>{title('Самостоятельная работа', 'Assignment')}</h2>
        {pair(item.task)}
        {cap && (
          <ol>
            {topics.map((p) => (
              <li key={p[0]}>{pair(p)}</li>
            ))}
          </ol>
        )}
        {isProject &&
          id === '08' &&
          pair([
            'Проверьте две организации, две роли, документы без правил и отзыв доступа после записи в кэш. В выдаче и контексте модели не должно быть чужих фрагментов.',
            'Test two organizations, two roles, documents without access rules and access revoked after caching. No restricted passage may reach retrieval output or model context.',
          ])}
        <div className="flex wrap">
          <a className="secondary" href={'#labs/' + lab}>
            <FlaskConical />
            {source.name}
          </a>
          {id === '23' && !isProject && (
            <a className="link" href="#project/08">
              {t('К проекту 08', 'Project 08')}
              <ArrowRight />
            </a>
          )}
          {id === '08' && isProject && (
            <a className="link" href="#module/23">
              {t('К примеру 23', 'Sample 23')}
              <ArrowRight />
            </a>
          )}
        </div>
        {lesson && (
          <section className="stack quiz">
            <h2>{title('Проверьте себя', 'Check your understanding')}</h2>
            {pair(lesson.question)}
            {lesson.choices.map((p, i) => (
              <button
                key={i}
                className={'choice ' + (answer === i ? (i === lesson.correct ? 'correct' : 'wrong') : '')}
                disabled={answer !== -1}
                onClick={() => {
                  setAnswer(i);
                  save?.({ type: 'quiz', id, score: i === lesson.correct ? 100 : 0 });
                }}
              >
                {pair(p)}
              </button>
            ))}
            {answer !== -1 && (
              <div role="status" className="stack">
                <b>
                  {answer === lesson.correct
                    ? title('Верно', 'Correct')
                    : title('Ответ неверный', 'Incorrect')}
                </b>
                {pair(lesson.reason)}
                <button className="link" onClick={() => setAnswer(-1)}>
                  {t('Повторить тест', 'Try again')}
                </button>
              </div>
            )}
          </section>
        )}
        {save && (
          <div className="stack actions">
            <p className="hint">
              {t(
                'Отметьте выполнение после самостоятельной проверки. Время занятия добавьте в календаре.',
                'Mark as complete after checking the work. Log study time on the calendar.',
              )}
            </p>
            <div className="flex wrap">
              {status === 'not_started' && (
                <button className="secondary" onClick={() => progress('in_progress')}>
                  {t('В работу', 'Start')}
                </button>
              )}
              <button
                className={status === 'completed' ? 'secondary' : 'primary'}
                onClick={() => progress(status === 'completed' ? 'in_progress' : 'completed')}
              >
                <Check />
                {status === 'completed'
                  ? t('Выполнено · вернуть в работу', 'Completed · reopen')
                  : t('Отметить выполненным', 'Mark complete')}
              </button>
            </div>
          </div>
        )}
        {!isProject && (
          <a
            className="link"
            href={Number(id) === modules.length ? '#project/capstone' : '#module/' + pad(Number(id) + 1)}
          >
            {Number(id) === modules.length
              ? t('К диплому', 'Capstone')
              : t('Следующее задание', 'Next exercise')}
            <ArrowRight />
          </a>
        )}
      </article>
    </div>
  );
}
