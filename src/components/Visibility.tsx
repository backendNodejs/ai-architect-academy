import { ids, title as lessonTitle } from '../data/firstLaunch';
import React from 'react';
import { ArrowLeft, Eye, SlidersHorizontal } from 'lucide-react';
import type { Journal } from '../lib/progress';
import { projects, modules, type Translate } from '../lib/course';
import Calendar from './Calendar';
import { shareable, guestJournal } from '../lib/visibility';

type Props = {
  journal: Journal;
  t: Translate;
  today: string;
  preview: boolean;
  onChange: (s: Journal['sharing']) => void;
};

export default function Visibility({ journal, t, today, preview, onChange }: Props) {
  const prefs = journal.sharing;
  const toggle = (key: 'calendar' | 'quizScores' | 'capstone', label: string) => (
    <label className="setting">
      <input
        type="checkbox"
        checked={prefs[key]}
        onChange={() => onChange({ ...prefs, [key]: !prefs[key] })}
      />
      {label}
    </label>
  );
  const choices = projects.filter((m) => shareable(m.id) && journal.projects[m.id] === 'completed');
  const visible = guestJournal(journal);
  const scores = Object.entries(visible.days)
    .sort(([a], [b]) => b.localeCompare(a))
    .flatMap(([date, d]) => d.quizAttempts.map((q) => ({ ...q, date })));
  const shown = projects.filter((m) => visible.projects[m.id]);
  return (
    <>
      <div className="heading flex split wrap">
        <h1>
          {preview ? t('Вид для гостя', 'Guest preview') : t('Видимость результатов', 'Result visibility')}
        </h1>
        <a className="link" href={preview ? '#settings' : '#home'}>
          <ArrowLeft />
          {preview ? t('Настройки', 'Settings') : t('Обзор', 'Overview')}
        </a>
      </div>
      <p className="hint">
        {t('Локальный предпросмотр. Ничего не публикуется.', 'Local preview. Nothing is published.')}
      </p>
      {!preview ? (
        <section className="card stack log">
          <h2>{t('Что показать гостям', 'What guests can see')}</h2>
          {toggle('calendar', t('Календарь занятий', 'Activity calendar'))}
          {toggle('quizScores', t('Результаты тестов', 'Quiz scores'))}
          <h2>{t('Завершённые работы', 'Completed projects')}</h2>
          <small>
            {t(
              'Работы по 1С и личные заметки всегда скрыты.',
              '1C projects and private notes always stay hidden.',
            )}
          </small>
          {choices.map((m) => (
            <label key={m.id} className="setting">
              <input
                type="checkbox"
                checked={prefs.projectIds.includes(m.id)}
                onChange={(e) =>
                  onChange({
                    ...prefs,
                    projectIds: e.target.checked
                      ? [...prefs.projectIds, m.id]
                      : prefs.projectIds.filter((i) => i !== m.id),
                  })
                }
              />
              {t(m.title[0], m.title[1])}
            </label>
          ))}
          {journal.capstone === 'completed' && toggle('capstone', t('Диплом', 'Capstone'))}
          <a className="primary" href="#guest">
            <Eye />
            {t('Посмотреть как гость', 'Preview as guest')}
          </a>
        </section>
      ) : (
        <>
          {prefs.calendar && <Calendar journal={visible} t={t} today={today} />}
          {prefs.quizScores && (
            <section className="card stack log">
              <h2>{t('Результаты тестов', 'Quiz scores')}</h2>
              {!scores.length && <p>{t('Пока нет попыток', 'No attempts yet')}</p>}
              {scores.map((q, i) => {
                const m = modules.find((x) => x.id === q.id);
                return (
                  <div className="flex split" key={i}>
                    <span>
                      {q.date} ·{' '}
                      {m
                        ? t(m.title[0], m.title[1])
                        : ids.includes(q.id)
                          ? t(...lessonTitle(ids.indexOf(q.id)))
                          : q.id}
                    </span>
                    <b>{q.scorePercent}%</b>
                  </div>
                );
              })}
            </section>
          )}
          {(!!shown.length || visible.capstone === 'completed') && (
            <section className="card stack log">
              <h2>{t('Проекты', 'Projects')}</h2>
              {shown.map((m) => (
                <p key={m.id}>{t(m.title[0], m.title[1])}</p>
              ))}
              {visible.capstone === 'completed' && <p>{t('Диплом выполнен', 'Capstone completed')}</p>}
            </section>
          )}
          {!shown.length && visible.capstone !== 'completed' && !prefs.calendar && !prefs.quizScores && (
            <div className="card log">{t('Все результаты закрыты', 'All results are private')}</div>
          )}
          <a href="#settings" className="secondary log">
            <SlidersHorizontal />
            {t('Изменить видимость', 'Edit visibility')}
          </a>
        </>
      )}
    </>
  );
}
