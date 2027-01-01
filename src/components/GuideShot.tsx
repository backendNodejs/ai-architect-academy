import React from 'react';
import type { Translate } from '../lib/course';

const extra = {
  terminal: [
    'https://code.visualstudio.com/docs/terminal/basics',
    1000,
    535,
    'Встроенный терминал VS Code. Сравните расположение панели, ваша строка приглашения может выглядеть иначе.',
    'VS Code integrated terminal. Locate the panel. Your prompt may look different.',
  ],
  interpreter: [
    'https://code.visualstudio.com/docs/python/environments',
    1000,
    371,
    'Выбор интерпретатора Python в VS Code.',
    'Select the Python interpreter in VS Code.',
  ],
  run: [
    'https://code.visualstudio.com/docs/python/python-tutorial',
    1000,
    280,
    'Запуск файла Python в терминале.',
    'Run a Python file in the terminal.',
  ],
  breakpoint: [
    'https://code.visualstudio.com/docs/python/python-tutorial',
    763,
    291,
    'Точка останова рядом с номером строки.',
    'Breakpoint beside a line number.',
  ],
  debug: [
    'https://code.visualstudio.com/docs/debugtest/debugging',
    1000,
    528,
    'Панель отладки и стек вызовов.',
    'Debug controls and the call stack.',
  ],
  clone: [
    'https://docs.github.com/en/repositories/creating-and-managing-repositories/cloning-a-repository',
    926,
    694,
    'Кнопка копирования HTTPS-адреса в меню Code.',
    'Copy the HTTPS URL in the Code menu.',
  ],
  pr: [
    'https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request',
    1000,
    89,
    'Кнопка Compare & pull request после отправки ветки.',
    'Compare & pull request after pushing a branch.',
  ],
  issues: [
    'https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-an-issue',
    1000,
    80,
    'Вкладка Issues в репозитории.',
    'The Issues tab in a repository.',
  ],
  review: [
    'https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/reviewing-proposed-changes-in-a-pull-request',
    1000,
    93,
    'Вкладка Files changed в запросе на слияние.',
    'The Files changed tab on a pull request.',
  ],
} as const;
type Kind = 'quota' | 'stop' | keyof typeof extra;
const shotIds: Record<string, Kind> = {
  '02.01.01.01': 'terminal',
  '02.01.01.02': 'interpreter',
  '02.01.01.05': 'run',
  '02.06.02.02': 'breakpoint',
  '02.06.02.03': 'debug',
  '01.03.03.03': 'clone',
  '01.04.03.01': 'issues',
  '01.04.03.02': 'pr',
  '01.04.03.03': 'review',
};
export function LessonShot({ id, t }: { id: string; t: Translate }) {
  const kind = shotIds[id];
  return kind ? <GuideShot t={t} kind={kind} /> : null;
}
declare const __GUIDE_SHOTS__: Record<Kind, string> | undefined;
export function GuideShot({ t, kind }: { t: Translate; kind: Kind }) {
  const shot = kind === 'quota' || kind === 'stop' ? null : extra[kind];
  const src =
    typeof __GUIDE_SHOTS__ === 'undefined'
      ? (shot ? './guide-' : './codespaces-') + kind + '.png'
      : __GUIDE_SHOTS__[kind];
  const ms = shot?.[0].startsWith('https://code.visualstudio.com/');
  const caption = shot
    ? t(shot[3], shot[4])
    : kind === 'quota'
      ? t(
          'Usage hours и Storage. На снимке пример другого аккаунта.',
          'Usage hours and Storage. Example from another account.',
        )
      : t('В меню … выберите Stop codespace.', 'Select Stop codespace in the … menu.');
  const source = shot
    ? shot[0]
    : 'https://docs.github.com/en/codespaces/' +
      (kind === 'quota'
        ? 'troubleshooting/troubleshooting-included-usage'
        : 'developing-in-a-codespace/stopping-and-starting-a-codespace');
  return (
    <figure className="guideShot">
      <details>
        <summary
          aria-label={t('Увеличить или свернуть снимок', 'Expand or collapse screenshot') + ' · ' + caption}
        >
          <img
            src={src}
            alt={caption}
            loading="lazy"
            width={shot ? shot[1] : 1000}
            height={shot ? shot[2] : kind === 'quota' ? 335 : 382}
          />
          <small>{t('Нажмите на снимок для изменения размера', 'Select the screenshot to resize')}</small>
        </summary>
      </details>
      <figcaption>
        {caption}{' '}
        <a href={source} target="_blank" rel="noreferrer">
          {ms ? 'Microsoft · VS Code Docs' : 'GitHub Docs'}
        </a>{' '}
        ·{' '}
        <a
          href={
            ms
              ? 'https://creativecommons.org/licenses/by/3.0/us/'
              : 'https://creativecommons.org/licenses/by/4.0/'
          }
          target="_blank"
          rel="noreferrer"
        >
          {ms ? 'CC BY 3.0 US' : 'CC BY 4.0'}
        </a>
      </figcaption>
    </figure>
  );
}
