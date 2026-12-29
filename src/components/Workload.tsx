import React from 'react';
import { ArrowRight, CalendarClock, RotateCcw, SlidersHorizontal } from 'lucide-react';
import type { Translate } from '../lib/course';
import { calc, format, routeFor, base, total, type Workload } from '../lib/workload';
type Props = { t: Translate; plan: Workload };
export function PaceCard({ t, plan }: Props) {
  const { weekly, finish } = calc(plan),
    { date, num } = format(t);
  return (
    <a className="card flex paceCard" href="#workload">
      <span className="tile">
        <CalendarClock />
      </span>
      <div className="fill">
        <b>{t('Учебная нагрузка', 'Study schedule')}</b>
        <small>
          {plan.days} {t('дн.', 'days')} × {num(plan.hours)} {t('ч', 'h')} · {num(weekly)}{' '}
          {t('ч в неделю', 'h per week')}
        </small>
      </div>
      <div className="finishLabel">
        <small>{t('Прогноз защиты', 'Estimated finish')}</small>
        <b>{date(finish)}</b>
      </div>
      <span className="secondary">
        <SlidersHorizontal />
        {t('Изменить', 'Adjust')}
      </span>
    </a>
  );
}
const range = (limit: number) => Array.from({ length: limit }, (_, i) => i + 1);
export function Planner({
  t,
  plan,
  change,
  saved,
}: { change: (w: Workload) => void; saved: boolean } & Props) {
  const { date, num } = format(t),
    h = t('ч', 'h');
  const { weekly, annual, months, volume, finish, n, p, schedule, next } = calc(plan);
  const field = (key: 'hours' | 'days' | 'weeks' | 'pace', label: string, options: number[]) => (
    <label>
      {label}
      <select
        name={key}
        value={plan[key]}
        onChange={(ev) => change({ ...plan, [key]: Number(ev.target.value) })}
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {key === 'pace'
              ? o === 100
                ? t('По плану', 'As estimated')
                : o === 80
                  ? t('На 20% меньше', '20% less')
                  : t('На 20% больше', '20% more')
              : num(o)}
          </option>
        ))}
      </select>
    </label>
  );
  const [y, m] = plan.start.split('-');
  return (
    <>
      <div className="heading flex split wrap">
        <h1>{t('Учебная нагрузка', 'Study schedule')}</h1>
        <button className="link" onClick={() => change({ ...base })}>
          <RotateCcw />
          {t('Исходные значения', 'Reset defaults')}
        </button>
      </div>
      <div className="planner">
        <section className="card stack">
          <h2>{t('Ваш график', 'Your preferences')}</h2>
          <div className="paceInputs">
            {field('days', t('Дней в неделю', 'Days per week'), range(7))}
            {field(
              'hours',
              t('Часов в день', 'Hours per day'),
              range(20).map((i) => i / 2),
            )}
            {field('weeks', t('Учебных недель в году', 'Study weeks per year'), range(52))}
            {field('pace', t('Время на тот же объём', 'Time for the same work'), [80, 100, 120])}
            <label>
              {t('Месяц начала', 'Start month')}
              <select
                name="month"
                value={m}
                onChange={(e) => change({ ...plan, start: y + '-' + e.target.value })}
              >
                {range(12).map((i) => (
                  <option key={i} value={String(i).padStart(2, '0')}>
                    {new Intl.DateTimeFormat(t('ru', 'en'), { month: 'long', timeZone: 'UTC' }).format(
                      new Date(Date.UTC(2027, i - 1)),
                    )}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {t('Год начала', 'Start year')}
              <select
                name="year"
                value={y}
                onChange={(e) => change({ ...plan, start: e.target.value + '-' + m })}
              >
                {range(10).map((i) => (
                  <option key={i} value={2026 + i}>
                    {2026 + i}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="flex wrap">
            <button className="secondary" onClick={() => change({ ...plan, weeks: 48 })}>
              {t('4 недели отдыха', '4 weeks off')}
            </button>
            <button className="secondary" onClick={() => change({ ...plan, weeks: 52 })}>
              {t('Без резерва', 'No breaks')}
            </button>
          </div>
          <p className="hint" role="status">
            {saved
              ? t(
                  'Изменения сохраняются только в этом браузере. На общем компьютере их увидит следующий пользователь этого профиля.',
                  'Changes are saved in this browser only. Others using the same browser profile can see them.',
                )
              : t(
                  'Сохранение недоступно. График действует до перезагрузки.',
                  'Storage is unavailable. Changes last until reload.',
                )}
          </p>
        </section>
        <div aria-live="polite" className="card forecast stack">
          <span className="tag">{t('Ориентировочная защита', 'Estimated completion')}</span>
          <h2 data-result="date">{date(finish)}</h2>
          <div className="metrics">
            {[
              [num(weekly), t('ч в неделю', 'h per week')],
              [num(annual), t('ч в год', 'h per year')],
              [num(months), t('месяцев', 'months')],
            ].map(([v, l]) => (
              <div key={l}>
                <b>{v}</b>
                <small>{l}</small>
              </div>
            ))}
          </div>
          <div className="flex split">
            <b>{t('Первые 12 месяцев', 'First 12 months')}</b>
            <b>{Math.min(100, Math.floor((100 * annual) / volume))}%</b>
          </div>
          <div className="paceTrack">
            <div style={{ width: Math.min(100, (100 * annual) / volume) + '%' }} />
          </div>
          <p>
            {t('Курсы', 'Courses')} {n}/62　·　{t('Мини-проекты', 'Mini projects')} {p}/12
          </p>
          {next ? (
            <>
              <p>
                {t('До защиты останется', 'Remaining to completion')} {num(volume - annual)} {h}.
              </p>
              <a href={routeFor(next.id)} className="link">
                {t('Ближайшая цель после года', 'Next milestone after year one')} · {next.id} <ArrowRight />
              </a>
            </>
          ) : (
            <p>
              {t(
                'План с дипломом укладывается в год. Резерв',
                'Includes the capstone within a year. Spare time',
              )}{' '}
              {num(annual - volume)} {h}.
            </p>
          )}
        </div>
      </div>
      <section className="card stack paceSection">
        <h2>{t('Прогноз по программе', 'Estimated timeline')}</h2>
        <p>
          {t('Весь маршрут с дипломом', 'Full path including the capstone')} ·{' '}
          <b>
            {num(volume)} {h}
          </b>
          .{' '}
          {t(
            'Расчёт от начала обучения при равномерном темпе, без факультативов. Это прогноз, фактические занятия в календаре его не меняют.',
            'Calculated from your start at a steady pace, excluding electives. Logged study time is separate from this projection.',
          )}
        </p>
        <details>
          <summary>{t('Что входит в оценку', 'About the estimate')}</summary>
          <p>
            {t(
              'Базовый объём — 1 228 ч на курсы с практикой, тестами и повторением, 182 ч на проекты и 108 ч на диплом. Сценарий ±20% изменяет оценку времени для всех работ. После первых двух курсов сравните фактическое время с ориентиром 43 ч.',
              'Baseline includes 1,228 h of courses, exercises, tests and review, 182 h of projects and 108 h for the capstone. The ±20% scenarios scale the whole estimate. Compare the first two courses with their baseline of 43 h.',
            )}
          </p>
        </details>
        <details>
          <summary>{t('Курсы и проекты по порядку', 'Course and project milestones')}</summary>
          {schedule.map((s) => (
            <a key={s.id} className="item" href={routeFor(s.id)}>
              <b className="tag">{s.id}</b>
              <span lang="ru" className="fill">
                {s.name}
                <small>
                  {num((s.hours * plan.pace) / 100)} {h}
                </small>
              </span>
              <small>{date(s.finish)}</small>
            </a>
          ))}
        </details>
        <a className="link" href="#course">
          {t('К программе', 'Curriculum')}
          <ArrowRight />
        </a>
      </section>
    </>
  );
}
