import React, { useState, useRef, useEffect } from 'react';
import { CalendarDays, Clock3, Flame, ChevronLeft, ChevronRight, Plus, X } from 'lucide-react';
import { activityLevel, dates, emptyDay, streak, type Journal, type Day, type Action } from '../lib/progress';
import { projects, type Translate } from '../lib/course';

type Props = { journal: Journal; t: Translate; today: string; save?: (a: Action) => void };
export default function Calendar({ journal, t, today, save }: Props) {
  const current = Number(today.slice(0, 4));
  const [year, setYear] = useState(current),
    [selected, select] = useState(today);
  const [hover, setHover] = useState(''),
    [duration, setDuration] = useState('30'),
    [project, setProject] = useState('');
  const dialog = useRef<HTMLDialogElement>(null),
    viewport = useRef<HTMLDivElement>(null);
  const keys = dates(year),
    offset = (new Date(keys[0]).getUTCDay() + 6) % 7,
    cols = Math.ceil((keys.length + offset) / 7);
  const column = (i: number) => Math.floor((i + offset) / 7) + 2;
  const day = (date: string): Day => journal.days[date] ?? emptyDay();
  const mins = (d: string) => day(d).minutes;
  const total = keys.reduce((s, d) => s + mins(d), 0);
  const last = year === current ? today : keys[keys.length - 1];
  const tDate = (d: string) =>
    new Date(d).toLocaleDateString(t('ru-RU', 'en-US'), {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    });
  const detail = (d: string) => {
    const v = day(d);
    return [
      tDate(d),
      v.minutes + t(' мин', ' min'),
      t('Уроки ', 'Lessons ') + v.lessons.length,
      t('Практика ', 'Exercises ') + v.exercises.length,
      t('Тесты ', 'Quizzes ') + (v.quizAttempts.map((x) => x.scorePercent + '%').join(', ') || '—'),
      t('Проекты ', 'Projects ') +
        (v.projects.concat(v.capstone ? [t('Диплом', 'Capstone')] : []).join(', ') || '—'),
    ].join(' · ');
  };
  const open = (d: string) => {
    select(d);
    setDuration('30');
    setProject('');
    dialog.current?.showModal();
  };
  useEffect(() => {
    const box = viewport.current;
    if (box) {
      box.scrollLeft = box.scrollWidth * (column(keys.indexOf(last)) / cols) - box.clientWidth * 0.86;
    }
  }, [year, today]);
  const available = 1440 - mins(selected);
  return (
    <section className="card log">
      <div className="flex split wrap">
        <div className="flex wrap">
          <h2>{t('Календарь активности', 'Activity calendar')}</h2>
          <div className="flex year">
            <button
              disabled={year <= 2026}
              onClick={() => setYear(year - 1)}
              aria-label={t('Назад на год', 'Previous year')}
            >
              <ChevronLeft />
            </button>
            <b>{year}</b>
            <button
              disabled={year >= Math.max(current, 2027)}
              onClick={() => setYear(year + 1)}
              aria-label={t('Вперёд на год', 'Next year')}
            >
              <ChevronRight />
            </button>
          </div>
        </div>
        <div className="flex summary wrap">
          <span>
            <CalendarDays />
            {keys.filter((k) => mins(k) > 0).length} {t('дн. занятий', 'active days')}
          </span>
          <span>
            <Clock3 />
            {Math.floor(total / 60)} {t('ч', 'h')} {total % 60} {t('мин', 'min')}
          </span>
          <span>
            <Flame color="#ea792c" />
            {t('Серия', 'Streak')} {year > current ? 0 : streak(journal.days, last)} {t('дн.', 'days')}
          </span>
        </div>
      </div>
      <div className="scroll" ref={viewport}>
        <div className="heat" style={{ gridTemplateColumns: '28px repeat(' + cols + ', minmax(0,1fr))' }}>
          {t('Пн Ср Пт', 'Mo We Fr')
            .split(' ')
            .map((v, i) => (
              <span key={v} className="weekday" style={{ gridRow: 2 + i * 2, gridColumn: 1 }}>
                {v}
              </span>
            ))}
          {keys.map((d, i) => {
            const col = column(i),
              row = ((i + offset) % 7) + 2;
            const level = activityLevel(mins(d));
            const hasEvent = journal.days[d] && !level;
            return (
              <React.Fragment key={d}>
                {d.endsWith('-01') && (
                  <span className="month" style={{ gridRow: 1, gridColumn: col + ' / span 3' }}>
                    {
                      t(
                        'Янв Фев Мар Апр Май Июн Июл Авг Сен Окт Ноя Дек',
                        'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec',
                      ).split(' ')[Number(d.slice(5, 7)) - 1]
                    }
                  </span>
                )}
                <button
                  className={'cell lv' + level + (hasEvent ? ' marked' : '') + (d === today ? ' now' : '')}
                  style={{ gridColumn: col, gridRow: row }}
                  disabled={d > today}
                  aria-label={detail(d)}
                  tabIndex={d === last ? 0 : -1}
                  onMouseEnter={() => setHover(d)}
                  onMouseLeave={() => setHover('')}
                  onFocus={() => setHover(d)}
                  onBlur={() => setHover('')}
                  onClick={() => open(d)}
                  onKeyDown={(e) => {
                    const step: Record<string, number> = {
                      ArrowDown: 1,
                      ArrowUp: -1,
                      ArrowRight: 7,
                      ArrowLeft: -7,
                    };
                    if (step[e.key]) {
                      e.preventDefault();
                      const b =
                        viewport.current?.querySelectorAll<HTMLButtonElement>('.cell')[i + step[e.key]];
                      if (b && !b.disabled) {
                        e.currentTarget.tabIndex = -1;
                        b.tabIndex = 0;
                        b.focus();
                      }
                    }
                  }}
                />
              </React.Fragment>
            );
          })}
        </div>
      </div>
      <div className="flex split wrap">
        {save ? (
          <button className="link" onClick={() => open(today)}>
            <Plus />
            {t('Записать занятие', 'Log study time')}
          </button>
        ) : (
          <span />
        )}
        <div className="flex legend">
          {t('Меньше', 'Less')}
          {[0, 1, 2, 3, 4].map((n) => (
            <span
              key={n}
              className={'lv' + n}
              title={['0', '1–29', '30–59', '60–119', '120+'][n] + t(' мин', ' min')}
            />
          ))}
          {t('Больше', 'More')}
        </div>
      </div>
      <p className="hint">
        {hover
          ? detail(hover)
          : t(
              'Выберите день для подробностей. Цвет показывает время занятий.',
              'Select a day for details. Color reflects study time.',
            )}
      </p>
      <dialog ref={dialog} onClose={() => setHover('')} aria-label={t('Записать занятие', 'Log study time')}>
        <div className="flex split">
          <h2>{tDate(selected)}</h2>
          <button className="icon" aria-label={t('Закрыть', 'Close')} onClick={() => dialog.current?.close()}>
            <X />
          </button>
        </div>
        <p>{detail(selected).split(' · ').slice(1).join(' · ')}</p>
        {save && (
          <form
            className="stack"
            onSubmit={(e) => {
              e.preventDefault();
              if (!e.currentTarget.checkValidity()) return;
              save({ type: 'time', date: selected, minutes: Number(duration), project });
              setYear(Number(selected.slice(0, 4)));
              dialog.current?.close();
            }}
          >
            <label>
              {t('Дата занятия', 'Study date')}
              <input
                type="date"
                value={selected}
                min="2026-01-01"
                max={today}
                required
                onChange={(e) => {
                  if (e.target.value && e.target.value <= today && e.target.value >= '2026-01-01')
                    select(e.target.value);
                }}
              />
            </label>
            <label>
              {t('Добавить минут', 'Minutes to add')}
              <input
                type="number"
                step={1}
                min={1}
                max={available}
                value={duration}
                required
                onChange={(e) => setDuration(e.target.value)}
              />
            </label>
            <label>
              {t('Работа над проектом', 'Project work')}
              <select value={project} onChange={(e) => setProject(e.target.value)}>
                <option value="">{t('Без проекта', 'No project')}</option>
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.id} · {t(p.title[0], p.title[1])}
                  </option>
                ))}
                <option value="capstone">{t('Диплом', 'Capstone')}</option>
              </select>
            </label>
            <button className="primary" type="submit" disabled={!available}>
              {t('Сохранить', 'Save')}
            </button>
          </form>
        )}
      </dialog>
    </section>
  );
}
