import { RunExample, PythonTask, UserInput } from './PythonPractice';
import { assessmentRoute } from '../data/assessments';
import { parallelText, ReadingTabs } from './Reading';
import { FillPractice, Lab } from './Workshop';
import { LessonShot } from './GuideShot';
import { BeforeLaunch, AfterLaunch } from './CodespacesGuide';
import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, Terminal } from 'lucide-react';
import type { Translate, Mode } from '../lib/course';
import { type Action, type Journal } from '../lib/progress';
import { responses } from '../data/firstLaunch';
import { available, ids, title, route } from '../data/available';
import { navigation } from '../data/navigation';
import { NavigationPractice, NavigationLab } from './NavigationPractice';
type Props = {
  t: Translate;
  id: string;
  mode: Mode;
  changeMode: (mode: Mode) => void;
  journal: Journal;
  save?: (act: Action) => void;
};
export const finished = (journal: Journal) =>
  new Set(
    Object.values(journal.days)
      .flatMap((d) => d.lessons)
      .filter((id) => ids.includes(id)),
  );
export default function FirstLaunch({ t, id, mode, changeMode, journal, save }: Props) {
  const i = ids.indexOf(id);
  const [input, edit] = useState(''),
    [trial, run] = useState(''),
    [solved, solve] = useState(false),
    [choice, choose] = useState(-1),
    [passed, pass] = useState(false);
  const done = finished(journal);
  if (i < 0)
    return (
      <a className="link heading" href={route(0)}>
        {t('К первому уроку', 'Open first lesson')}
      </a>
    );
  const { entry: lesson, group, index } = available[i];
  const unit = group.unit,
    nav = unit.id === navigation.id;
  const py = 'py' in lesson ? lesson : null;
  const workshop = 'blank' in lesson;
  const courseId = unit.id.split('.').slice(0, 2).join('.');
  const courseEnd = !ids[i + 1]?.startsWith(courseId + '.');
  const last = index === group.entries.length - 1,
    ok = choice === lesson.correct;
  const pair = parallelText(mode);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().replace(/[ \t]+/g, ' ');
    run(cmd);
    if (cmd === lesson.command) solve(true);
  };
  const answer = (index: number) => {
    choose(index);
    const success = index === lesson.correct;
    save?.({ type: 'lesson', id, score: success ? 100 : 0 });
    if (success) pass(true);
  };
  const output = Object.hasOwn(responses, trial) ? responses[trial] : null;
  const source = lesson.source;
  return (
    <div className="launch">
      <div className="heading flex split wrap">
        <a href={'#outline/' + unit.id} className="link">
          <ArrowLeft />
          {t('К плану курса', 'Course outline')}
        </a>
        <ReadingTabs mode={mode} changeMode={changeMode} />
      </div>
      <div className="launchLayout">
        <aside className="card">
          <b>{t(unit.title, group.en)}</b>
          <nav aria-label={t('Уроки раздела', 'Unit lessons')}>
            {ids.map(
              (key, n) =>
                available[n].group === group && (
                  <a
                    key={key}
                    aria-label={t(...title(n))}
                    title={t(...title(n))}
                    href={route(n)}
                    aria-current={i === n ? 'step' : undefined}
                  >
                    <span>
                      {done.has(key) ? <Check aria-label={t('Готово', 'Done')} /> : available[n].index + 1}
                    </span>
                    {t(...title(n))}
                  </a>
                ),
            )}
          </nav>
        </aside>
        <div className="stack">
          <article className="card stack">
            <div className="flex split wrap">
              <span className="tag">
                <BookOpen />
                {id}
              </span>
              <small>
                {t('Урок', 'Lesson')} {index + 1} / {group.entries.length}
              </small>
            </div>
            <h1>{pair(title(i))}</h1>
            <div className="launchGoal">{pair(lesson.goal)}</div>
            {lesson.theory.map((p, n) => (
              <React.Fragment key={n}>
                <p>{pair(p)}</p>
                {id === '01.01.01.04' && n === 0 && <BeforeLaunch t={t} pair={pair} />}
              </React.Fragment>
            ))}
            <LessonShot id={id} t={t} />
            <h2>{t('Разбор примера', 'Worked example')}</h2>
            {py ? (
              <RunExample entry={py} id={id} t={t} pair={pair} />
            ) : (
              <div className="launchCode">
                <small>{workshop ? t('Пример', 'Example') : t('Введите', 'Type')}</small>
                <pre>
                  <code>{lesson.example}</code>
                </pre>
                <small>
                  {workshop ? t('Пример результата', 'Sample result') : t('Пример вывода', 'Sample output')}
                </small>
                <pre>
                  <samp>{lesson.result}</samp>
                </pre>
              </div>
            )}
            <p>{pair(lesson.read)}</p>
            {workshop && !py && (
              <small>
                {t(
                  'Пример показан для разбора. Команды для самостоятельного запуска и исходные данные — в конце раздела.',
                  'Study the example here. Find runnable practice and sample data at the end of the unit.',
                )}
              </small>
            )}
            {id === '01.01.01.04' && <AfterLaunch t={t} pair={pair} />}
            <details>
              <summary>{t('Сравнить перевод с источником', 'Compare with the source')}</summary>
              <p lang="ru">{source[3]}</p>
              <p className="paired" lang="en">
                {source[2]}
              </p>
              <a href={source[1]} target="_blank" rel="noreferrer" className="link">
                {source[0]} ↗
              </a>
              {i === 6 && (
                <p>
                  <a
                    className="link"
                    target="_blank"
                    rel="noreferrer"
                    href="https://man7.org/linux/man-pages/man1/ls.1.html"
                  >
                    ls(1) ↗
                  </a>
                </p>
              )}
            </details>
          </article>
          <section className="card stack">
            <h2>
              <Terminal /> {t('Попробуйте сами', 'Try it yourself')}
            </h2>
            <p>{pair(lesson.task)}</p>
            {py && <PythonTask entry={py} id={id} t={t} pair={pair} />}
            {'blank' in lesson ? (
              <FillPractice python={py} entry={lesson} t={t} pair={pair} onSuccess={() => solve(true)} />
            ) : nav ? (
              <NavigationPractice t={t} index={index} onSuccess={() => solve(true)} />
            ) : (
              <form onSubmit={submit} className="launchCode">
                <label htmlFor="bashInput">
                  {t(
                    'Тренажёр · только команды примеров и заданий',
                    'Simulator · only example and exercise commands',
                  )}
                </label>
                <div className="launchInput">
                  <span aria-hidden>$</span>
                  <input
                    id="bashInput"
                    autoComplete="off"
                    spellCheck={false}
                    autoCorrect="off"
                    autoCapitalize="off"
                    value={input}
                    onChange={(e) => edit(e.target.value)}
                    maxLength={100}
                  />
                  <button disabled={!input.trim()}>{t('Выполнить', 'Run')} ↵</button>
                </div>
                <div role="status">
                  {trial && (
                    <>
                      <pre>
                        <code>$ {trial}</code>
                        {output && <samp>{'\n' + output}</samp>}
                      </pre>
                      {trial === lesson.command
                        ? t('Верно. Теперь ответьте на вопрос.', 'Correct. Now answer the question.')
                        : output
                          ? t(
                              'Команда работает. Измените её по условию задания.',
                              'This works. Adapt it to the task.',
                            )
                          : trial.startsWith('$')
                            ? t(
                                'Уберите знак $ в начале строки. Приглашение уже есть.',
                                'Remove the leading $. The prompt is already there.',
                              )
                            : pair('fail' in lesson ? lesson.fail : lesson.hint)}
                    </>
                  )}
                </div>
              </form>
            )}
            {!py && (
              <small>
                {workshop
                  ? t(
                      'Проверяется фрагмент из примера с учётом регистра. Код не исполняется. Не вводите секреты.',
                      'Case-sensitive practice checks the missing text only. No code runs. Never enter secrets.',
                    )
                  : t(
                      'Это имитация Bash. Ввод остаётся на странице. Не вводите пароли и личные данные.',
                      'This simulates Bash locally. Do not enter credentials or personal data.',
                    )}
              </small>
            )}
            <details>
              <summary>{t('Подсказка', 'Hint')}</summary>
              {pair(lesson.hint)}
              <details>
                <summary>
                  {py
                    ? t('Показать оба варианта ответа', 'Show both accepted answers')
                    : workshop
                      ? t('Показать решение', 'Show solution')
                      : nav
                        ? t('Показать шаги с начальной позиции', 'Show steps from the start')
                        : t('Показать команду', 'Show command')}
                </summary>
                <div className="launchCode">
                  {py && (
                    <>
                      <small>{t('Только пропуск', 'Missing part only')}</small>
                      <pre>
                        <code>{py.blank[1]}</code>
                      </pre>
                      <small>{t('Весь образец для поля ответа', 'Complete answer for the field')}</small>
                    </>
                  )}
                  <pre>
                    <code>{lesson.command}</code>
                  </pre>
                </div>
              </details>
            </details>
          </section>
          {solved && (
            <section className="card stack launchQuiz">
              <h2>{t('Самопроверка', 'Knowledge check')}</h2>
              <p>{pair(lesson.question)}</p>
              {py?.quizCode && (
                <div className="launchCode">
                  <small>
                    {t(
                      'Код Python для разбора · предскажите результат без запуска',
                      'Python code · predict the result without running it',
                    )}
                  </small>
                  <pre>
                    <code>{py.quizCode}</code>
                  </pre>
                </div>
              )}
              {py && <UserInput value={py.quizInput} t={t} />}
              {lesson.options.map((o, n) => (
                <button
                  className={'secondary answer' + (choice === n ? (ok ? ' correct' : ' wrong') : '')}
                  key={n}
                  disabled={choice !== -1}
                  onClick={() => answer(n)}
                >
                  {String.fromCharCode(65 + n)}. {o[0] === o[1] ? o[0] : pair(o)}
                </button>
              ))}
              <div role="status">
                {choice !== -1 && (
                  <>
                    <b>{ok ? t('Верно', 'Correct') : t('Пока неверно', 'Try again')}</b>
                    <p>{pair(lesson.why)}</p>
                  </>
                )}
              </div>
              {choice !== -1 && !ok && (
                <button className="link retry" onClick={() => choose(-1)}>
                  {t('Ответить ещё раз', 'Try again')}
                </button>
              )}
              {passed && (
                <small>
                  {save
                    ? t(
                        'Урок пройден. Время занятия внесите в календарь на главной.',
                        'Lesson complete. Enter time on the dashboard calendar.',
                      )
                    : t(
                        'Урок пройден. На публичном портале результат не сохраняется.',
                        'Lesson complete. Public mode does not store scores.',
                      )}
                </small>
              )}
            </section>
          )}
          {'transfer' in lesson && (
            <section className="card stack extension">
              <h2>{t('Проверьте себя на другом примере', 'Try a variation')}</h2>
              <p>{pair(lesson.transfer[0])}</p>
              <details>
                <summary>{t('Сравнить с разбором', 'Compare your reasoning')}</summary>
                <p>{pair(lesson.transfer[1])}</p>
              </details>
            </section>
          )}
          {last && nav && <NavigationLab t={t} />}
          {last && workshop && <Lab id={unit.id} t={t} pair={pair} />}
          {last && unit.id === '01.01.01' && (
            <section className="card stack realLab">
              <span className="tag">{t('Самостоятельная работа', 'Independent practice')}</span>
              <h2>{t('Проверьте рабочую среду', 'Check your workspace')}</h2>
              <p>
                {t(
                  'Откройте настоящий Bash в Linux. Закройте подсказки. Введите каждую команду вручную. Результаты оставьте у себя.',
                  'Open a real Bash session in Linux. Close the hints. Type each command manually. Keep the results private.',
                )}
              </p>
              <ol>
                <li>
                  {t(
                    'Узнайте имя пользователя, имя ядра и ID дистрибутива. Объясните, почему это три разных ответа.',
                    'Find the user, kernel name and distribution ID. Explain why the answers differ.',
                  )}
                </li>
                <li>
                  {t(
                    'Покажите только имя каталога /home. Подпишите команду, опцию и путь.',
                    'Show only the directory name /home. Label the command, option and path.',
                  )}
                </li>
                <li>
                  {t(
                    'Проверьте, как Bash выполняет help. Получите краткую справку о самой help.',
                    'Find out how Bash runs help. Get the short synopsis of help itself.',
                  )}
                </li>
              </ol>
              <details>
                <summary>{t('Сверить решение', 'Check your work')}</summary>
                <pre className="launchCode">
                  {'whoami\nuname -s\ncat /etc/os-release\nls -d /home\ntype help\nhelp -s help'}
                </pre>
                <p>
                  {t(
                    'Ищите имя учётной записи, Linux и поле ID. В четвёртой строке ls — программа, -d — опция, /home — путь. Результат — одна строка /home. Последние ответы должны указать на встроенную команду и показать её синтаксис.',
                    'Look for the username, Linux and the ID field. In line four, ls is the program, -d the option and /home the path. Expect a single line /home. The last two results should identify a builtin and show its syntax.',
                  )}
                </p>
              </details>
              <p>
                {t(
                  'Готовы к навигации, если можете повторить все три действия без подсказок и объяснить вывод. Если запутались, вернитесь к урокам 2, 5, 6 и 7.',
                  'Move on when you can repeat all three steps unaided and explain the output. If needed, revisit lessons 2, 5, 6 and 7.',
                )}
              </p>
              <a
                href="https://docs.github.com/en/codespaces/developing-in-a-codespace/stopping-and-starting-a-codespace"
                target="_blank"
                rel="noreferrer"
                className="link"
              >
                {t(
                  'После занятия в Codespaces выберите … → Stop codespace',
                  'After practice in Codespaces choose … → Stop codespace',
                )}{' '}
                ↗
              </a>
            </section>
          )}
          <div className="flex wrap split">
            <a
              className="link"
              href={
                i === 0
                  ? '#outline/01.01'
                  : ids[i - 1].startsWith(courseId + '.')
                    ? route(i - 1)
                    : assessmentRoute(ids[i - 1].split('.').slice(0, 2).join('.'))
              }
            >
              <ArrowLeft />
              {t('Назад', 'Back')}
            </a>
            <a className="primary" href={courseEnd ? assessmentRoute(courseId) : route(i + 1)}>
              {courseEnd
                ? t('Итоговая работа', 'Course assessment')
                : last
                  ? t('Следующий раздел', 'Next unit')
                  : t('Следующий урок', 'Next lesson')}
              <ArrowRight />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
