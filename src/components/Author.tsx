import React from 'react';
import { ArrowUpRight, Github, Linkedin, Star } from 'lucide-react';

type Props = { english?: boolean; background?: string };

export default function Author({ english = false, background = '../orion.jpg' }: Props) {
  const hint = english
    ? 'Open the project on GitHub and select Star'
    : 'Откройте проект на GitHub и нажмите Star';
  return (
    <main
      className="aca author"
      lang={english ? 'en' : 'ru'}
      aria-label={english ? 'About the author' : 'Об авторе'}
    >
      <img className="authorSky" src={background} alt="" />
      <div className="authorLinks">
        <a href="https://github.com/backendNodejs">
          <Github aria-hidden />
          GitHub
        </a>
        <a href="https://www.linkedin.com/in/yuriy-kim-6b732916b">
          <Linkedin aria-hidden />
          LinkedIn
        </a>
        <a
          className="authorStar"
          href="https://github.com/backendNodejs/ai-architect-academy"
          title={hint}
          aria-description={hint}
        >
          <Star aria-hidden fill="currentColor" />
          {english ? 'Thank the author' : 'Поблагодарить автора'}
          <ArrowUpRight aria-hidden />
        </a>
      </div>
    </main>
  );
}
