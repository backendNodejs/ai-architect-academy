import React, { useState } from 'react';
import { engineering, ids, groups, title, courseNames } from '../data/available';
import { assessmentRoute, assessmentTitle } from '../data/assessments';
import type { Translate, Pair } from '../lib/course';
type Props = { t: Translate };
const routes: Record<string, Pair> = {
  '01.01': [
    'Начните здесь с нуля. После Linux можно чередовать Bash и Git.',
    'Start here from zero. After Linux you can alternate Bash and Git.',
  ],
  '01.02': [
    'После Linux. Можно изучать вместе с Git. Циклы и кавычки пригодятся при ревью.',
    'After Linux, alongside Git. Loops and quoting will help during review.',
  ],
  '01.03': [
    'После Linux. Можно проходить одновременно с Bash. Затем переходите к веткам и ревью.',
    'After Linux, alongside Bash. Then move on to branches and review.',
  ],
  '01.04': [
    'После Git. Для ревью скрипта повторите кавычки и аргументы из 01.02.01–02. Остальную часть Bash можно завершить параллельно.',
    'After Git. Review quoting and arguments in 01.02.01–02 for script review. Finish the rest of Bash in parallel.',
  ],
};
export function Linkage({ t, id }: Props & { id: string }) {
  return routes[id] ? <p>{t(...routes[id])}</p> : null;
}
export function MapLinks({ t }: Props) {
  return (
    <nav className="mapLinks">
      <a href="#engineering" className="link">
        {t('01 · Карта модуля и пробное задание', '01 · Module map and warm-up')} →
      </a>
      <a href="#quality" className="link">
        {t('Как устроено обучение', 'Teaching methods')} →
      </a>
    </nav>
  );
}
function Warmup({ t }: Props) {
  const [value, edit] = useState(''),
    [tried, attempt] = useState(false);
  const correct = value.trim() === 'echo ready';
  return (
    <section className="card stack">
      <h2>{t('Проба без оценки', 'Ungraded warm-up')}</h2>
      <p>
        {t(
          'Научитесь различать команду и ответ компьютера. В этой иллюстрации $ отмечает место ввода. Слово echo просит вывести текст после пробела. Вторая строка показывает ответ.',
          'Distinguish a command from a response. Here $ marks where input begins. The word echo asks the shell to print the text after the space. The second line shows the response.',
        )}
      </p>
      <div className="launchCode">
        <pre>
          <code>$ echo ready</code>
          {'\n'}
          <samp>ready</samp>
        </pre>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            attempt(true);
          }}
        >
          <label htmlFor="warmup">
            {t(
              'Введите только команду в поле ниже. Нажмите Enter.',
              'Enter just the command below and press Enter.',
            )}
          </label>
          <div className="launchInput">
            <span>$</span>
            <input
              id="warmup"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              value={value}
              onChange={(e) => {
                edit(e.target.value);
                attempt(false);
              }}
            />
            <button>{t('Проверить', 'Check')}</button>
          </div>
          <div role="status">
            {tried &&
              (correct
                ? t(
                    'Получилось. Ответ оболочки — ready. Теперь попробуйте объяснить, какую часть строки вы измените для вывода hello.',
                    'Correct. The shell replies ready. Which part would you change to print hello?',
                  )
                : value.trim().startsWith('$')
                  ? t(
                      'Знак $ уже стоит слева. Уберите его из поля.',
                      'The $ prompt is already present. Remove it from your input.',
                    )
                  : value.trim() === 'ready'
                    ? t(
                        'Это ответ. Введите первую строку начиная с echo.',
                        'That is the response. Enter the first line starting with echo.',
                      )
                    : t(
                        'Наберите echo, пробел и ready строчными латинскими буквами.',
                        'Type echo, a space, then ready in lowercase.',
                      ))}
          </div>
        </form>
      </div>
      <small>
        {t(
          'Этот тренажёр сравнивает текст. Следов в календаре и оценок не останется.',
          'This trainer compares text. No calendar entries or scores are saved.',
        )}
      </small>
      <a className="link" href={'#lesson/' + ids[0]}>
        {t('Начать первый урок', 'Start lesson one')} →
      </a>
    </section>
  );
}
export function Engineering({ t, done, personal }: Props & { done: Set<string>; personal: boolean }) {
  return (
    <div className="stack mapArea">
      <MapLinks t={t} />
      <section className="card stack">
        <span className="tag">{t('Модуль 01 · AI Engineer', 'Module 01 · AI Engineer')}</span>
        <h1>{t('Инженерное окружение', 'Engineering environment')}</h1>
        <p>
          {t(
            'Подготовьте среду Linux, автоматизируйте работу с файлами и научитесь передавать проверяемые изменения команде. Достаточно браузера для первой пробы. Для самостоятельных работ понадобится Linux с Bash и Git.',
            'Prepare Linux, automate file tasks and deliver reviewable changes. Start with a browser. Independent labs use Linux with Bash and Git.',
          )}
        </p>
        <b>
          {t(
            '4 курса · 20 разделов · 112 уроков · 4 итоговые работы',
            '4 courses · 20 units · 112 lessons · 4 assessments',
          )}
        </b>
        {personal && (
          <small>
            {t('Пройдено в этой версии', 'Completed in this version')} · {done.size}/{ids.length}
          </small>
        )}
      </section>
      <Warmup t={t} />
      <section className="card stack">
        <h2>{t('Что изучать параллельно', 'What can run in parallel')}</h2>
        <p>
          {t(
            'Пройдите 01.01 Linux. Затем чередуйте 01.02 Bash и 01.03 Git. После Git можно начать 01.04. Для первого раза достаточно двух параллельных курсов.',
            'Complete Linux first. Alternate 01.02 Bash and 01.03 Git. Start 01.04 after Git. Two parallel courses are enough for a first pass.',
          )}
        </p>
        <details>
          <summary>{t('Как это связано с другими модулями', 'Connections to other modules')}</summary>
          <p>
            {t(
              'После Linux можно начать основы Python или SQL вместе с оставшейся частью модуля 01. После Bash открывается путь к сетям. В этой версии за пределами модуля 01 опубликованы планы курсов.',
              'After Linux, Python or SQL basics can run alongside the rest of module 01. Networking follows Bash. This version provides outlines for the other modules.',
            )}
          </p>
          <div className="mapLinks">
            {['02.01', '03.01', '04.01'].map((id, i) => (
              <a className="link" key={id} href={'#outline/' + id}>
                {id} · {['Python', 'SQL', t('Сети', 'Networking')][i]}
              </a>
            ))}
          </div>
        </details>
      </section>
      {engineering.map((c) => (
        <section className="card stack" key={c.id}>
          <h2>
            {c.id} · {t(c.title, courseNames[c.id])}
          </h2>
          <Linkage t={t} id={c.id} />
          {groups
            .filter((g) => g.unit.id.startsWith(c.id + '.'))
            .map((g) => (
              <details key={g.unit.id}>
                <summary>
                  {g.unit.id} · {t(g.unit.title, g.en)} <small> · {g.entries.length}</small>
                </summary>
                {ids.map(
                  (key, i) =>
                    key.startsWith(g.unit.id + '.') && (
                      <a className="mapLesson" key={key} href={'#lesson/' + key}>
                        <small>
                          {key} {personal && done.has(key) ? '✓' : ''}
                        </small>
                        <span>{t(...title(i))}</span>
                      </a>
                    ),
                )}
              </details>
            ))}
          <a className="link" href={assessmentRoute(c.id)}>
            {t('Итоговая работа', 'Course assessment')} · {t(...assessmentTitle(c.id)!)} →
          </a>
        </section>
      ))}
    </div>
  );
}
const references: [string, string, string, string][] = [
  [
    'UC Berkeley · CS 61A, Lab 0',
    'https://cs61a.org/fa26/labs/lab00/',
    'Проверяем среду до содержательных задач. Пример — первый запуск Codespaces и проверка версии Bash.',
    'Check the environment first, as in the Codespaces and Bash setup.',
  ],
  [
    'ETH Zürich · Introduction to Machine Learning',
    'https://las.inf.ethz.ch/teaching/introml-s26',
    'Берём идею пробного проекта. В модуле 01 это короткий ввод команды без оценки.',
    'Adapt the practice project to a short ungraded command warm-up.',
  ],
  [
    'MIT · 6.100L, Finger Exercises',
    'https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/pages/finger-exercises/',
    'Закрепляем новое действие сразу после объяснения. Например, смените опцию команды и объясните эффект.',
    'Practise each new idea immediately. Change a command option and explain its effect.',
  ],
  [
    'Carnegie Mellon · 15-110',
    'https://www.cs.cmu.edu/~110/schedule.html',
    'Прослеживаем состояние программы. В Git записываем версии файла и индекса до и после add.',
    'Trace changing state, such as a file and index before and after add.',
  ],
  [
    'Stanford · CS231n, Course Project',
    'https://cs231n.stanford.edu/project.html',
    'Делим работу на этапы и требуем доказательства результата. Для итоговой работы сохраните цель, способ проверки и вывод.',
    'Use milestones and evidence. Keep the goal, test method and conclusion for each final.',
  ],
];
export function Quality({ t }: Props) {
  return (
    <div className="stack mapArea">
      <MapLinks t={t} />
      <section className="card stack">
        <h1>{t('Как устроено обучение', 'Teaching methods')}</h1>
        <ol className="steps">
          {[
            t(
              'Прочитайте цель и найдите, где выполнять действие. Если термин незнаком, вернитесь к предыдущему уроку по карте.',
              'Read the goal and identify the workspace. Use the map to revisit unfamiliar concepts.',
            ),
            t(
              'Проследите пример. Предскажите результат и раскройте разбор. При расхождении найдите первый шаг, где ваше ожидание изменилось.',
              'Trace the example. Predict, reveal and locate the first point where your expectation differed.',
            ),
            t(
              'Решите новое задание в тренажёре и ответьте на вопрос. Отметка подтверждает эту проверку. Реальный запуск и качество решения оцениваются отдельно.',
              'Complete practice and the quiz. The mark covers this check. Execution and solution quality are separate.',
            ),
            t(
              'Завершите раздел самостоятельной практикой в последнем уроке. В итоговой работе сначала закройте подсказки, затем сравните результат с критериями.',
              'Complete unit practice in the last lesson. Attempt the assessment before revealing hints, then compare with the criteria.',
            ),
            t(
              'На следующем занятии воспроизведите решение на других данных. Если не можете объяснить ошибку, повторите опыт с одним изменением.',
              'At your next session repeat with different inputs. If an error is unclear, change one thing and repeat.',
            ),
          ].map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ol>
        <h2>{t('Когда идти дальше', 'When to move on')}</h2>
        <p>
          {t(
            'Вы можете без подсказки повторить действие, объяснить результат, исправить одну ошибку и показать проверку на другом входе. Для портфолио оставьте README, обезличенный пример и воспроизводимые шаги.',
            'Repeat unaided, explain the result, correct one error and show a second input. Keep a README, synthetic data and reproducible steps for your portfolio.',
          )}
        </p>
      </section>
      <section className="card stack">
        <h2>{t('Откуда взяты методические идеи', 'Teaching references')}</h2>
        <p>
          {t(
            'Это самостоятельная программа. Университеты не проверяли и не аккредитовали её. Ссылки ведут к примерам подходов. Технические источники и фрагменты с переводом приведены в каждом уроке.',
            'An independent curriculum. The universities have not reviewed or accredited it. Links illustrate methods. Each lesson cites technical sources and translated excerpts.',
          )}
        </p>
        {references.map(([name, url, ru, en]) => (
          <div key={name}>
            <a className="link" href={url} target="_blank" rel="noreferrer">
              {name} ↗
            </a>
            <p>{t(ru, en)}</p>
          </div>
        ))}
        <a className="link" href="#engineering">
          {t('К программе модуля 01', 'Open module 01')} →
        </a>
      </section>
    </div>
  );
}
