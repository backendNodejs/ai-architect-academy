import { Assessment } from './Assessment';
import { assessmentRoute } from '../data/assessments';
import FirstLaunch, { finished } from './FirstLaunch';
import {
  activeCourses,
  courseLabel,
  ids,
  route as lessonRoute,
  title as lessonTitle,
} from '../data/available';
import { Planner, PaceCard } from './Workload';
import { Catalog, Outline } from './Catalog';
import { base, parseWorkload, core, type Workload } from '../lib/workload';
import React, { useEffect, useState } from 'react';
import {
  CalendarClock,
  LayoutGrid,
  BookOpen,
  FolderClosed,
  FlaskConical,
  Lightbulb,
  Globe,
  Moon,
  Sun,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  ClipboardCheck,
  Download,
  Check,
  LockKeyhole,
  SlidersHorizontal,
  Layers3,
  Search,
  GraduationCap,
} from 'lucide-react';
import Visibility from './Visibility';
import Author from './Author';
import Calendar from './Calendar';
import Study, { External } from './Study';
import {
  capstone,
  environments,
  limits,
  modules,
  projects,
  projectStages,
  stages,
  stageFor,
  type Mode,
  type Translate,
  type Item,
} from '../lib/course';
import { lessons } from '../data/lessons';
import { completed, download, here, initial, record, type Action, type Journal } from '../lib/progress';

const prefix = 'academy.v2.';
function read(key: string) {
  try {
    return localStorage.getItem(prefix + key);
  } catch {
    return null;
  }
}
function write(key: string, value: string) {
  try {
    localStorage.setItem(prefix + key, value);
    return true;
  } catch {
    return false;
  }
}
const routes = ['home', 'course', 'workload', 'projects', 'labs', 'guide'];
const glyphs = [LayoutGrid, BookOpen, CalendarClock, FolderClosed, FlaskConical, Lightbulb];
function Header({
  view,
  english,
  flip,
  dark,
  toggle,
  t,
}: {
  view: string;
  english: boolean;
  flip: () => void;
  dark: boolean;
  toggle: () => void;
  t: Translate;
}) {
  const labels = [
    t('Обзор', 'Overview'),
    t('Программа', 'Curriculum'),
    t('Нагрузка', 'Schedule'),
    t('Проекты', 'Projects'),
    t('Лаборатории', 'Labs'),
    t('Памятка', 'Guide'),
  ];
  const tab = ['module', 'outline', 'examples', 'lesson', 'assessment'].includes(view)
    ? 'course'
    : view === 'project'
      ? 'projects'
      : view;
  return (
    <header className="top">
      <div className="bar flex split">
        <a className="brand flex" href="#home">
          <svg aria-hidden="true" viewBox="0 0 42 46">
            <path fill="#6554ed" d="M21 1 41 12 21 23 1 12Z" />
            <path fill="#9184ff" d="M1 17 21 28 41 17V24L21 35 1 24Z" />
            <path fill="#5847d9" d="M1 29 21 40 41 29V36L21 46 1 36Z" />
          </svg>
          <span>
            AI Solutions Architect<em>Academy</em>
          </span>
        </a>
        <nav className="flex">
          {routes.map((r, i) => {
            const Icon = glyphs[i];
            return (
              <a key={r} className="navlink" aria-current={tab === r ? 'page' : undefined} href={'#' + r}>
                <Icon />
                {labels[i]}
              </a>
            );
          })}
        </nav>
        <div className="flex tools">
          <button
            className="lang"
            onClick={flip}
            aria-label={t('Switch to English', 'Переключить на русский')}
          >
            <Globe />
            {english ? 'EN' : 'RU'}
          </button>
          <button
            className="icon"
            aria-label={dark ? t('Светлая тема', 'Light mode') : t('Тёмная тема', 'Dark mode')}
            onClick={toggle}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
        </div>
      </div>
    </header>
  );
}
function Row({
  item,
  t,
  project = false,
  journal,
}: {
  item: Item;
  t: Translate;
  project?: boolean;
  journal: Journal;
}) {
  const cap = item.id === 'capstone',
    state = cap ? journal.capstone : (project ? journal.projects : journal.modules)[item.id];
  const i = project ? FolderClosed : BookOpen,
    Icon = cap ? GraduationCap : i;
  return (
    <a className="item" href={'#' + (project ? 'project' : 'module') + '/' + item.id}>
      <span className="tile">
        <Icon />
      </span>
      <span className="fill">
        <b>{t(item.title[0], item.title[1])}</b>
        <small>
          {cap
            ? t('Итоговая работа', 'Final project')
            : (project ? t('Проект ', 'Project ') : t('Пример ', 'Sample ')) + item.id}
          {!project && lessons[item.id] ? ' · ' + t('Урок и тест', 'Lesson and quiz') : ''}
        </small>
      </span>
      {state === 'completed' ? (
        <span className="tag good">
          <Check />
          {t('Готово', 'Done')}
        </span>
      ) : state === 'in_progress' ? (
        <span className="tag">{t('В работе', 'In progress')}</span>
      ) : (
        <ChevronRight />
      )}
    </a>
  );
}
function SampleArchive({ t, journal }: { t: Translate; journal: Journal }) {
  const [query, search] = useState('');
  const norm = (s: string) => s.toLowerCase().replace(/ё/g, 'е');
  const q = norm(query.trim()),
    match = (m: Item) =>
      norm(
        [...m.title, m.id, ...m.task, m.id === '23' ? 'policy-aware retrieval права доступа' : ''].join(' '),
      ).includes(q);
  const next = modules.find((m) => journal.modules[m.id] !== 'completed');
  let found = false;
  const sections = stages.map((s, i) => {
    const all = norm(s.join(' ')).includes(q);
    const list = modules.slice(limits[i], limits[i + 1]).filter((x) => all || match(x));
    const work = (i === 7 ? [capstone] : projects.filter((_, k) => projectStages[k] === i)).filter(
      (x) => all || match(x),
    );
    if (!list.length && !work.length) return null;
    found = true;
    return (
      <details key={i + q} className="card" open={!!q || i === (next ? stageFor(next.id) : 7)}>
        <summary>
          <span className="index">{String(i + 1).padStart(2, '0')}</span> {t(...s)}
        </summary>
        {list.map((m) => (
          <Row key={m.id} item={m} t={t} journal={journal} />
        ))}
        {work.map((m) => (
          <Row key={'p' + m.id} item={m} t={t} journal={journal} project />
        ))}
      </details>
    );
  });
  return (
    <>
      <div className="heading flex split wrap">
        <h1>{t('Демонстрационные задания · 0.2', 'Sample exercises · 0.2')}</h1>
        <label className="search">
          <Search />
          <input
            type="search"
            value={query}
            onChange={(e) => search(e.target.value)}
            placeholder={t('Найти модуль или проект', 'Search modules and projects')}
            aria-label={t('Поиск', 'Search')}
          />
        </label>
      </div>
      <div className="stack">
        <a className="link" href="#course">
          ← {t('К программе', 'Curriculum')}
        </a>
        <p className="hint">
          {t(
            'Архив пробных заданий со старой нумерацией. Отметки в архиве не засчитываются за курсы новой программы.',
            'Previous tasks use legacy numbering. Their completion does not count towards new courses.',
          )}
        </p>
        {found ? sections : <p>{t('Совпадений нет. Попробуйте «RAG».', 'No matches. Try “RAG”.')}</p>}
      </div>
    </>
  );
}
function Guide({ t, personal }: { t: Translate; personal: boolean }) {
  return (
    <>
      <h1 className="heading">{t('Памятка', 'Guide')}</h1>
      <div className="stack">
        <section className="card stack">
          <h2>{t('Как заниматься', 'How to study')}</h2>
          <p>
            {t(
              'Выберите нагрузку и откройте курс. На главной выберите 01 «Инженерное окружение» или 02 «Программирование на Python». В них 302 урока и 11 итоговых работ. Прочитайте объяснение, выполните упражнение и ответьте на вопрос. В конце раздела выполните практику. В плане курса отдельно откройте «Итоговую работу». Четыре демонстрационных примера с тестами доступны отдельно.',
              'Choose your schedule, then open a course. Choose 01 Engineering environment or 02 Python programming on the dashboard. They include 302 lessons and 11 assessments. Read, practise, answer the question and finish each unit with independent practice. Open Course assessment in the course outline. Four sample exercises with quizzes are separate.',
            )}
          </p>
          <a className="link" href={lessonRoute(0)}>
            {t('К первому уроку', 'First lesson')}
            <ArrowRight />
          </a>
        </section>
        <section className="card stack">
          <h2>{t('Перевод и оригинал', 'Translation and original')}</h2>
          <p>
            {t(
              'Язык меню переключается вверху страницы. Для сравнения абзацев выберите RU + EN внутри урока. Код и команды остаются в оригинале. Для открытой документации можно установить Immersive Translate, указать русский как язык перевода и нажать «Перевести» в меню расширения.',
              'Use the top bar to switch the interface language. Select RU + EN in a lesson to compare paragraphs. Code and commands stay unchanged. For public documentation, install Immersive Translate, select Russian as the target language and click Translate in the extension menu.',
            )}
          </p>
          <External
            label="Immersive Translate"
            url={'https://immersivetranslate.com/' + t('ru/', '') + 'docs/features/webpage/'}
          />
        </section>
        <section className="card stack">
          <h2>{t('Перед запуском практики', 'Before starting a lab')}</h2>
          <p>
            {t(
              'Проверьте доступную квоту. Используйте открытые или вымышленные данные. Для задач с 1С используйте учебную базу либо имитатор. Не включайте рабочие данные и ключи в репозиторий.',
              'Check your quota. Use public or fictional data. For 1C tasks use a training database or mock service. Keep workplace data and credentials out of the repository.',
            )}
          </p>
          <a className="link" href="#labs">
            {t('К лабораториям', 'Open labs')}
            <ArrowRight />
          </a>
        </section>
        {personal && (
          <section className="card stack">
            <h2>{t('Ваш журнал', 'Your journal')}</h2>
            <p>
              {t(
                'Занятия хранятся в этом браузере. Время вносится вручную по волгоградскому времени после занятия, включая работу вне сайта. Не учитывайте перерывы. Цвет дня меняется на 1, 30, 60 и 120 минутах. Контур обозначает будущие даты, точка — событие без записанного времени. Серия учитывает дни подряд с ненулевым временем. Сохраните копию журнала перед очисткой браузера.',
                'Study records stay in this browser. Log time manually in the Volgograd time zone, including off-site work and excluding breaks. Color levels begin at 1, 30, 60 and 120 minutes. Outlines mark future dates and dots mark events without logged time. Your streak counts consecutive days with recorded time. Export before clearing browser data.',
              )}
            </p>
          </section>
        )}
      </div>
    </>
  );
}
function Labs({ t, index }: { t: Translate; index: string }) {
  const entries = environments.map((lab, i) => ({ lab, i }));
  if (index) entries.sort((a, b) => Number(b.i === +index) - Number(a.i === +index));
  return (
    <>
      <h1 className="heading">{t('Лаборатории', 'Labs')}</h1>
      <div className="stack">
        {entries.map(({ lab, i }) => (
          <section className="card stack" key={lab.name}>
            <h2>{lab.name}</h2>
            <p>{t(lab.description[0], lab.description[1])}</p>
            <div className="flex wrap">
              <External label={t('Открыть сервис', 'Open service')} url={lab.url} />
              <a className="secondary" href={[lessonRoute(3), '#module/12', '#project/11'][i]}>
                {t('К заданию', 'View assignment')}
                <ArrowRight />
              </a>
            </div>
            <small>{t(lab.fallback[0], lab.fallback[1])}</small>
          </section>
        ))}
      </div>
    </>
  );
}
type Personal = {
  t: Translate;
  journal: Journal;
  save?: (act: Action) => void;
  today: string;
  art: string;
  plan: Workload;
  authorHref: string;
};
function Dashboard({ t, journal, save, today, art, authorHref, plan }: Personal) {
  const quizzes = Object.entries(journal.days)
    .sort(([a], [b]) => b.localeCompare(a))
    .flatMap(([date, d]) =>
      d.quizAttempts
        .slice()
        .reverse()
        .map((v) => ({ ...v, date })),
    );
  const complete = finished(journal);
  const [section, setSection] = useState(() => {
    const last = read('section');
    return last === '01' || last === '02' ? last : (ids.find((k) => !complete.has(k))?.slice(0, 2) ?? '02');
  });
  const selectSection = (value: string) => {
    write('section', value);
    setSection(value);
  };
  const visibleCourses = activeCourses.filter((c) => c.id.startsWith(section + '.'));
  const visibleIds = ids.filter((k) => k.startsWith(section + '.'));
  const count = visibleIds.filter((k) => complete.has(k)).length;
  const resume = ids.findIndex((k) => k.startsWith(section + '.') && !complete.has(k));
  const python = section === '02';
  const demos = completed(journal.modules);
  const scoreTitle = (id: string) => {
    const n = ids.indexOf(id);
    if (n >= 0) return t(...lessonTitle(n));
    const m = modules.find((m) => m.id === id);
    return m ? t(m.title[0], m.title[1]) : id;
  };
  const recent = save ? quizzes.slice(0, 3) : [];
  return (
    <>
      <div className="heading flex split wrap">
        <h1>
          {save ? t('Моё обучение', 'My learning') : t('Программа AI Engineer', 'AI Engineer curriculum')}
        </h1>
        {save ? (
          <div className="flex wrap">
            <a
              className="icon"
              aria-label={t('Видимость результатов', 'Result visibility')}
              title={t('Видимость результатов', 'Result visibility')}
              href="#settings"
            >
              <SlidersHorizontal />
            </a>
            <button
              className="link"
              onClick={() => download('progress.json', JSON.stringify(journal, null, 2) + '\n')}
            >
              <Download />
              {t('Скачать прогресс', 'Export progress')}
            </button>
          </div>
        ) : (
          <span className="tag">2027</span>
        )}
      </div>
      <div
        className="tabs flex wrap modulePicker"
        role="group"
        aria-label={t('Выберите модуль', 'Choose module')}
      >
        <button aria-pressed={!python} onClick={() => selectSection('01')}>
          01 · {t('Инженерное окружение', 'Engineering environment')}
        </button>
        <button aria-pressed={python} onClick={() => selectSection('02')}>
          02 · {t('Программирование на Python', 'Python programming')}
        </button>
      </div>
      <nav className="courseJump" aria-label={t('Курсы модуля ' + section, 'Module ' + section + ' courses')}>
        {visibleCourses.map((c) => {
          const keys = ids.filter((k) => k.startsWith(c.id + '.'));
          return (
            <a className="card" href={'#outline/' + c.id} key={c.id}>
              <small>{c.id}</small>
              <b>{t(...courseLabel(c.id))}</b>
              <span>
                {save ? keys.filter((k) => complete.has(k)).length + '/' : ''}
                {keys.length}
              </span>
            </a>
          );
        })}
      </nav>
      <div className="grid">
        <section className="card hero">
          <img src={art} alt="" className="art" />
          <div className="over flex wrap">
            <span className="tag">AI Engineer</span>
            <span>
              {t('Модуль ' + section, 'Module ' + section) +
                ' · ' +
                (save ? count + '/' + visibleIds.length : visibleIds.length + t(' уроков', ' lessons'))}
            </span>
          </div>
          <h2>
            {python
              ? t('Программирование на Python', 'Python programming')
              : t('Инженерное окружение', 'Engineering environment')}
          </h2>
          <a
            className="primary white"
            href={resume === -1 ? assessmentRoute(visibleCourses[0].id) : lessonRoute(resume)}
          >
            {resume < 0
              ? t('К итоговым работам', 'Course assessments')
              : count
                ? t('Продолжить', 'Continue')
                : t('Начать первый урок', 'Start first lesson')}{' '}
            <ArrowRight />
          </a>
          {python ? (
            <a className="jumpNavigation" href="#assessment/02.01">
              {t('Семь итоговых работ', 'Seven assessments')} →
            </a>
          ) : (
            <a className="jumpNavigation" href="#lesson/01.01.03.01">
              {t('01.01.03 · Файлы и каталоги', '01.01.03 · Files and directories')} →
            </a>
          )}
        </section>
        <section className="card progressBox stack">
          <h2>{t('Структура программы', 'Curriculum')}</h2>
          <div className="flex split prog">
            <div className="tile big">
              <Layers3 />
            </div>
            <div className="fill stack stats">
              {[
                t('Курсы', 'Courses'),
                t('Темы уроков', 'Lesson topics'),
                t('Мини-проекты', 'Mini projects'),
              ].map((k, i) => (
                <div className="flex split" key={i}>
                  <span>{k}</span>
                  <b>{[core.length, 1095, projects.length][i]}</b>
                </div>
              ))}
            </div>
          </div>
          <a className="link borderTop" href="#course">
            {t('Перейти к программе', 'View curriculum')}
            <ArrowRight />
          </a>
        </section>
      </div>
      <PaceCard t={t} plan={plan} />
      {save && <Calendar journal={journal} today={today} t={t} save={save} />}
      <div className="lower">
        <section className="card">
          <div className="flex split">
            <h2>
              {save ? t('Последние тесты', 'Recent quizzes') : t('Примеры с тестами', 'Sample quizzes')}
            </h2>
            <a className="link" href={save ? '#tests' : '#examples'}>
              {t('Все', 'All')}
              <ArrowRight />
            </a>
          </div>
          {save && recent.length === 0 && (
            <p className="hint">
              {t(
                'Здесь появятся результаты после первого теста.',
                'Your first quiz result will appear here.',
              )}
            </p>
          )}
          {recent.length
            ? recent.map((q, i) => (
                <a key={i} href={ids.includes(q.id) ? '#lesson/' + q.id : '#module/' + q.id} className="item">
                  <span className="tile">
                    <ClipboardCheck />
                  </span>
                  <span className="fill">
                    {scoreTitle(q.id)}
                    <small>{q.date}</small>
                  </span>
                  <b>{q.scorePercent}%</b>
                </a>
              ))
            : modules
                .filter((m) => lessons[m.id])
                .slice(0, 4)
                .map((m) => <Row key={m.id} item={m} t={t} journal={journal} />)}
          {save && (
            <a className="flex borderTop demoSummary" href="#examples">
              <span>
                {t('Выполнено демозаданий', 'Sample tasks completed')} · {demos}/{modules.length}
              </span>
              <b className="ring" style={{ width: 42, height: 42, fontSize: 13 }}>
                {Math.round((demos * 100) / modules.length)}%
              </b>
            </a>
          )}
        </section>
        <section className="card">
          <div className="flex split">
            <h2>{t('Мини-проекты', 'Mini projects')}</h2>
            <a className="link" href="#projects">
              {t('Все', 'All')}
              <ArrowRight />
            </a>
          </div>
          {projects.slice(0, 3).map((x) => (
            <Row key={x.id} item={x} t={t} journal={journal} project />
          ))}
        </section>
      </div>
      <footer className="flex split wrap">
        <span>
          {save ? (
            <>
              <LockKeyhole />
              {t('Локальный журнал · без синхронизации', 'Local journal · no sync')}
            </>
          ) : (
            'AI Solutions Architect Academy'
          )}
        </span>
        <a href={authorHref}>{t('Об авторе', 'About the author')}</a>
      </footer>
    </>
  );
}

type Props = { personal?: boolean; art?: string; orion?: string };
export default function Portal({ personal = false, art = './terminal.svg', orion }: Props) {
  const [plan, setPlan] = useState<Workload>(base),
    [saved, setSaved] = useState(true);
  const [route, navigate] = useState('home'),
    [english, setEnglish] = useState(false),
    [dark, setDark] = useState(false),
    [mode, setMode] = useState<Mode>('ru');
  const [journal, setJournal] = useState<Journal>(initial),
    [error, fail] = useState(false),
    [ready, markReady] = useState(false);
  const t: Translate = (ru, en) => (english ? en : ru);
  useEffect(() => {
    const handle = () => {
      const nextRoute = location.hash.slice(1) || 'home';
      const nextSection = nextRoute.match(/^(?:lesson|assessment|outline)\/(01|02)\./)?.[1];
      if (nextSection) write('section', nextSection);
      navigate(nextRoute);
      window.scrollTo(0, 0);
    };
    setPlan(parseWorkload(read('workload')));
    setEnglish(read('ui') === 'en');
    setDark(read('theme') === 'dark');
    const chosen = read('mode');
    if (chosen === 'both' || chosen === 'en') setMode(chosen);
    if (personal) {
      try {
        const raw = read('progress');
        if (raw) {
          const data = JSON.parse(raw);
          if (data.version !== 1 || !data.modules || !data.days || !data.projects) throw Error();
          setJournal(data);
        }
      } catch {
        fail(true);
      }
    }
    handle();
    markReady(true);
    window.addEventListener('hashchange', handle);
    return () => window.removeEventListener('hashchange', handle);
  }, [personal]);
  useEffect(() => {
    if (ready) document.documentElement.lang = english ? 'en' : 'ru';
  }, [ready, english]);
  const changeMode = (m: Mode) => {
    write('mode', m);
    setMode(m);
  };
  const [view, id = ''] = route.split('/');
  const scoreIds = view === 'tests' ? finished(journal) : null;
  if (personal && view === 'author') return <Author english={english} background={orion} />;
  const today = here(journal.timeZone);
  const persist = (next: Journal) => {
    setJournal(next);
    if (!error && !write('progress', JSON.stringify(next))) fail(true);
  };
  const save = personal ? (act: Action) => persist(record(journal, act, here(journal.timeZone))) : undefined;
  const module = modules.find((m) => m.id === id),
    project = [...projects, capstone].find((p) => p.id === id);
  const item = view === 'module' ? module : view === 'project' ? project : null;
  const heading = t('Вернуться на главную', 'Back to overview');
  return (
    <div className={'aca' + (dark ? ' dark' : '')} lang={english ? 'en' : 'ru'}>
      <Header
        view={view}
        t={t}
        dark={dark}
        english={english}
        flip={() => {
          write('ui', english ? 'ru' : 'en');
          setEnglish(!english);
        }}
        toggle={() => {
          write('theme', dark ? 'light' : 'dark');
          setDark(!dark);
        }}
      />
      <main className="shell">
        {error && (
          <p role="alert">
            {t(
              'Хранилище недоступно. Скачайте прогресс перед закрытием.',
              'Storage is unavailable. Export progress before closing.',
            )}
          </p>
        )}
        {route === 'home' ? (
          <Dashboard
            plan={plan}
            t={t}
            journal={journal}
            today={today}
            save={save}
            art={art}
            authorHref={personal ? '#author' : t('./author/', './author/?lang=en')}
          />
        ) : personal && (view === 'guest' || view === 'settings') ? (
          <Visibility
            journal={journal}
            today={today}
            t={t}
            preview={view === 'guest'}
            onChange={(sharing) => persist({ ...journal, sharing })}
          />
        ) : view === 'course' ? (
          <Catalog t={t} plan={plan} />
        ) : view === 'workload' ? (
          <Planner
            t={t}
            saved={saved}
            plan={plan}
            change={(w) => {
              setPlan(w);
              setSaved(write('workload', JSON.stringify(w)));
            }}
          />
        ) : view === 'lesson' ? (
          <FirstLaunch
            key={id}
            id={id}
            t={t}
            mode={mode}
            changeMode={changeMode}
            journal={journal}
            save={save}
          />
        ) : view === 'assessment' ? (
          <Assessment key={id} id={id} mode={mode} changeMode={changeMode} t={t} />
        ) : view === 'outline' ? (
          <Outline key={id} id={id} t={t} />
        ) : view === 'examples' ? (
          <SampleArchive t={t} journal={journal} />
        ) : view === 'projects' ? (
          <>
            <h1 className="heading">{t('Проекты', 'Projects')}</h1>
            <div className="card">
              {[...projects, capstone].map((x) => (
                <Row key={x.id} item={x} t={t} journal={journal} project />
              ))}
            </div>
          </>
        ) : view === 'labs' ? (
          <Labs t={t} index={id} />
        ) : view === 'guide' ? (
          <Guide t={t} personal={personal} />
        ) : item ? (
          <Study
            key={route}
            t={t}
            item={item}
            isProject={view === 'project'}
            mode={mode}
            changeMode={changeMode}
            journal={journal}
            save={save}
          />
        ) : view === 'tests' && personal ? (
          <>
            <h1 className="heading">{t('Результаты тестов', 'Quiz scores')}</h1>
            <p className="hint">
              {t(
                'Откройте курс, чтобы увидеть попытки по каждому уроку. Самостоятельные работы проверяются вручную.',
                'Open a course to see lesson attempts. Independent work is self-assessed.',
              )}
            </p>
            <div className="card">
              {activeCourses.map((c) => (
                <details key={c.id} className="scoreGroup">
                  <summary>
                    {c.id} · {t(...courseLabel(c.id))} ·{' '}
                    {ids.filter((k) => k.startsWith(c.id + '.') && scoreIds?.has(k)).length}/
                    {ids.filter((k) => k.startsWith(c.id + '.')).length}
                  </summary>
                  {ids.map(
                    (key, i) =>
                      key.startsWith(c.id + '.') && (
                        <section key={key}>
                          <a className="item" href={lessonRoute(i)}>
                            {key} · {t(...lessonTitle(i))}
                            <ArrowRight />
                          </a>
                          {Object.entries(journal.days)
                            .sort(([a], [b]) => b.localeCompare(a))
                            .flatMap(([date, d]) =>
                              d.quizAttempts
                                .filter((q) => q.id === key)
                                .map((q, n) => (
                                  <p key={date + n}>
                                    {date} · {q.scorePercent}%
                                  </p>
                                )),
                            )}
                        </section>
                      ),
                  )}
                </details>
              ))}
              <h2>{t('Демонстрационные задания', 'Sample exercises')}</h2>
              {modules
                .filter((m) => lessons[m.id])
                .map((m) => (
                  <section key={m.id}>
                    <Row item={m} journal={journal} t={t} />
                    {Object.entries(journal.days)
                      .sort(([a], [b]) => b.localeCompare(a))
                      .map(([d, v]) =>
                        v.quizAttempts
                          .filter((q) => q.id === m.id)
                          .map((q, i) => (
                            <p key={d + i}>
                              {d} · {q.scorePercent}%
                            </p>
                          )),
                      )}
                  </section>
                ))}
            </div>
          </>
        ) : (
          <a className="link heading" href="#home">
            <ArrowLeft />
            {heading}
          </a>
        )}
      </main>
    </div>
  );
}
