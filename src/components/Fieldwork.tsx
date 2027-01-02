import React from 'react';
import data from '../data/fieldwork.json';
import type { Translate, Pair } from '../lib/course';
type Element = {
  purpose: Pair;
  walk: Pair;
  kind: 'browser' | 'file' | 'case' | 'shell';
  setup?: string;
  variation?: [Pair, Pair];
  run?: string;
};
export const fieldwork = data as unknown as Record<string, Element>;
type Props = { t: Translate; id: string; pair: (p: Pair) => React.ReactNode };
export function attribution(url: string) {
  const map: Record<string, string> = {
    'www.redhat.com': 'Red Hat',
    'man7.org': 'man7.org',
    'docs.github.com': 'GitHub Docs',
    'missing.csail.mit.edu': 'MIT · The Missing Semester',
    'linuxcommand.org': 'William Shotts',
    'ubuntu.com': 'Canonical',
    'www.nano-editor.org': 'GNU nano',
    'manpages.debian.org': 'Debian Manpages',
    'mywiki.wooledge.org': 'Wooledge',
    'www.shellcheck.net': 'ShellCheck',
    'git-scm.com': url.includes('/book/') ? 'Scott Chacon & Ben Straub · Pro Git' : 'Git',
    'docs.gitlab.com': 'GitLab Docs',
  };
  const host = new URL(url).hostname;
  return map[host] ?? host;
}
export function Orientation({ id, t, pair }: Props) {
  const lesson = fieldwork[id];
  return (
    <>
      <h2>{t('Зачем это нужно', 'Why it matters')}</h2>
      <p>{pair(lesson.purpose)}</p>
      <div className="locationBar">
        <b>{t('Где работать', 'Workspace')}</b>
        {pair(
          lesson.kind === 'case'
            ? [
                'На странице урока. Ниже учебный образец для разбора. Не вводите его в терминал.',
                'On this page. Study the sample below. Do not enter it into a terminal.',
              ]
            : lesson.kind === 'browser'
              ? [
                  'На странице урока. Пример прочитайте здесь, ответ введите в поле тренажёра под ним. Устанавливать программы не нужно.',
                  'Stay on this page. Read the example, then use the practice field below. No installation needed.',
                ]
              : lesson.kind === 'file'
                ? [
                    'Сначала прочитайте текст файла Bash. Чтобы запустить его отдельно, раскройте инструкцию под примером.',
                    'Read the Bash file first. Expand the instructions below the example to run it separately.',
                  ]
                : id === '01.01.01.04'
                  ? [
                      'Сначала в браузере на GitHub, затем в окне VS Code. Если вы пока не запускаете Codespaces, выполняйте задание в тренажёре.',
                      'Start in GitHub in your browser, then switch to VS Code. You can practise in the simulator without launching Codespaces.',
                    ]
                  : [
                      'Прочитайте пример. Для запуска в Bash используйте инструкцию под ним. В тренажёре ниже своё задание.',
                      'Study the example. For a Bash run follow the instructions below it. The trainer has its own task.',
                    ],
        )}
      </div>
    </>
  );
}
function Block({ text }: { text: string }) {
  return (
    <div className="launchCode">
      <pre>
        <code>{text}</code>
      </pre>
    </div>
  );
}
export function Experiment({ id, t, pair, example }: Props & { example: string }) {
  const item = fieldwork[id];
  if (item.kind === 'case' || item.kind === 'browser' || id === '01.01.01.04') return null;
  return (
    <details className="experiment">
      <summary>{t('Повторить в Bash · исходные данные и запуск', 'Repeat in Bash · setup and run')}</summary>
      <p>
        {pair([
          'В Codespaces откройте меню Terminal → New Terminal (Терминал → Создать терминал). Выберите Bash в меню рядом с +. Приглашение $ уже показано, его не копируют. При >>> введите exit() и нажмите Enter.',
          'In Codespaces open Terminal → New Terminal. Choose Bash from the menu next to +. The $ prompt is already visible. At >>> enter exit() and press Enter.',
        ])}
      </p>
      <a href="#lesson/01.01.01.04" className="link">
        {t('Первый запуск и проверка квоты', 'Initial setup and quota check')}
      </a>
      <h3>{t('1. Откройте временную папку', '1. Enter a temporary directory')}</h3>
      <p>
        {pair([
          'Вставьте строку в Bash и нажмите Enter. mktemp -d создаст пустую папку, cd перейдёт в неё, pwd покажет путь. Если вместо нового пути появилась ошибка, остановитесь.',
          'Paste into Bash and press Enter. mktemp -d creates an empty folder, cd enters it and pwd prints the path. Stop if you see an error instead of a new path.',
        ])}
      </p>
      <Block text={'cd "$(mktemp -d)" && pwd'} />
      {item.setup && (
        <>
          <h3>{t('Подготовьте данные', 'Prepare the inputs')}</h3>
          <p>
            {pair(
              id.startsWith('01.0') && Number(id.slice(3, 5)) >= 3
                ? [
                    'В том же терминале выполните блок один раз. Он подготовит локальную историю для опыта. Если встретите ошибку, остановитесь. Все папки и адреса учебные.',
                    'Run this block once in that terminal. It prepares the local exercise repository. Stop on any error. All directories and addresses are for practice.',
                  ]
                : [
                    'По очереди выполните строки в том же терминале. Так появятся файлы или папки для примера. Проверьте имена через ls.',
                    'Run each line in that terminal to create the practice files or folders. Check the names with ls.',
                  ],
            )}
          </p>
          {id === '01.04.02.03' && (
            <p>
              {t(
                'Здесь специально возникнет CONFLICT. Дождитесь UU settings.',
                'CONFLICT is intentional here. Wait for UU settings.',
              )}
            </p>
          )}
          <details>
            <summary>{t('Что означают строки подготовки', 'Read the setup commands')}</summary>
            <p>
              {pair([
                'mkdir создаёт папку, cd переходит в неё. touch создаёт отсутствующий файл. echo и printf печатают текст, а знак > направляет его в файл с заменой содержимого. Два знака >> дописывают в конец.',
                'mkdir creates a directory and cd enters it. touch creates a missing file. echo and printf print text. A single > writes it to a file replacing its contents. A double >> appends.',
              ])}
            </p>
            {item.setup.includes('git init') && (
              <p>
                {pair([
                  'git init создаёт репозиторий. Параметр -b задаёт начальную ветку. Опция -q уменьшает количество сообщений. git config --local записывает настройки только в эту копию. git add отбирает изменения, git commit сохраняет их в истории.',
                  'git init creates a repository. The -b option names the initial branch. The -q option reduces output. git config --local changes this copy only. git add stages changes and git commit saves them in the history.',
                ])}
              </p>
            )}
            {item.setup.includes('hub.git') && (
              <p>
                {pair([
                  'hub.git — папка для обмена коммитами. В этом опыте она заменяет сетевой сервер. Копия peer, если встречается, играет роль коллеги. Все папки остаются внутри временного каталога.',
                  'The hub.git folder stands in for a network server. Where present, peer plays the role of a collaborator. All copies stay inside the temporary directory.',
                ])}
              </p>
            )}
          </details>
          <Block text={item.setup} />
        </>
      )}
      <h3>{t('2. Запустите опыт', '2. Run the experiment')}</h3>
      <p>
        {pair(
          item.kind === 'file'
            ? [
                'Скопируйте следующий блок целиком. Первая строка начинает запись в файл. Отдельная строка END_DEMO завершает её. Затем Bash запускает этот файл отдельно. Если видите только >, нажмите Ctrl+C и проверьте, что строка END_DEMO скопирована без пробелов.',
                'Copy the entire block. The first line opens a file for writing. END_DEMO on its own ends the file. Bash then runs it separately. If stuck at >, press Ctrl+C and check that END_DEMO has no spaces.',
              ]
            : [
                'Выполните строки ниже по очереди. В этом блоке уже подставлены учебные пути и ссылки на локальные версии.',
                'Run the lines below in order. This block uses practice paths and local revisions.',
              ],
        )}
      </p>
      {id === '01.01.06.05' && (
        <p>
          {t(
            'Здесь вы сами владеете output. Сравните с иллюстрацией, где владелец root.',
            'You own output here. Compare with root in the illustration.',
          )}
        </p>
      )}
      <Block text={item.run ?? example} />
      <p>
        {pair([
          'Сравните смысл ответа с разбором. Имена, номера, пути, даты и служебные сообщения могут отличаться. После опыта вернитесь к заданию на странице. Временная папка остаётся в среде.',
          'Compare the meaning with the walkthrough. Names, numbers, paths, dates and diagnostics can vary. Return to the exercise here. The temporary directory stays in the environment.',
        ])}
      </p>
    </details>
  );
}
