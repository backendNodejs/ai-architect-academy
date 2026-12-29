import React from 'react';
import type { Translate } from '../lib/course';

type Kind = 'quota' | 'stop';
declare const __GUIDE_SHOTS__: Record<Kind, string> | undefined;
export function GuideShot({ t, kind }: { t: Translate; kind: Kind }) {
  const src =
    typeof __GUIDE_SHOTS__ === 'undefined' ? './codespaces-' + kind + '.png' : __GUIDE_SHOTS__[kind];
  const caption =
    kind === 'quota'
      ? t(
          'Usage hours и Storage. На снимке пример другого аккаунта.',
          'Usage hours and Storage. Example from another account.',
        )
      : t('В меню … выберите Stop codespace.', 'Select Stop codespace in the … menu.');
  const source =
    'https://docs.github.com/en/codespaces/' +
    (kind === 'quota'
      ? 'troubleshooting/troubleshooting-included-usage'
      : 'developing-in-a-codespace/stopping-and-starting-a-codespace');
  return (
    <figure className="guideShot">
      <details>
        <summary
          aria-label={t('Увеличить или свернуть снимок', 'Expand or collapse screenshot') + ' · ' + caption}
        >
          <img src={src} alt={caption} loading="lazy" width={1000} height={kind === 'quota' ? 335 : 382} />
          <small>{t('Нажмите на снимок для изменения размера', 'Select the screenshot to resize')}</small>
        </summary>
      </details>
      <figcaption>
        {caption}{' '}
        <a href={source} target="_blank" rel="noreferrer">
          GitHub Docs
        </a>{' '}
        ·{' '}
        <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">
          CC BY 4.0
        </a>
      </figcaption>
    </figure>
  );
}
