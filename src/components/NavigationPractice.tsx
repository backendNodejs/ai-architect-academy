import React, { useState, useRef } from 'react';
import { navigationLessons } from '../data/navigation';
import { runLine, completion, steps } from '../lib/navigationShell';
import type { Translate, Pair } from '../lib/course';
import { GuideShot } from './GuideShot';
const problems: Record<string, Pair> = {
  quote: [
    'Закройте кавычку или завершите ввод после обратной косой черты.',
    'Close the quote or finish the escape sequence.',
  ],
  command: [
    'Тренажёр понимает pwd, cd, ls и ls -a. Вводите одну команду без знака $.',
    'Use pwd, cd, ls or ls -a. Enter one command without the $ prompt.',
  ],
  arguments: [
    'Слишком много аргументов. Если в имени есть пробел, заключите всё имя в кавычки.',
    'Too many arguments. Quote a name containing spaces.',
  ],
  missing: [
    'Путь не найден. Проверьте текущий адрес через pwd и имена через ls. Важен регистр букв.',
    'Path not found. Use pwd and ls to check your location and spelling. Names are case-sensitive.',
  ],
  file: [
    'Это файл. В этом упражнении выберите папку.',
    'This is a file. Choose a directory for this exercise.',
  ],
  completion: [
    'Нет однозначного дополнения. Введите начало имени папки из текущего каталога.',
    'No unique match. Type the start of a folder name in this directory.',
  ],
};
export function NavigationPractice({
  t,
  index,
  onSuccess,
}: {
  t: Translate;
  index: number;
  onSuccess: () => void;
}) {
  const current = navigationLessons[index];
  const [cwd, move] = useState(current.start),
    [line, edit] = useState(''),
    [progress, advance] = useState(0);
  const [log, record] = useState<{ line: string; output: string; error?: string }[]>([]);
  const [cursor, seek] = useState(0),
    [origin, mark] = useState(''),
    [notice, notify] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const tasks = steps[index],
    next = tasks[progress];
  function update(value: string, via = '') {
    edit(value);
    mark(via);
    notify(false);
    input.current?.focus();
  }
  function recall(offset: number) {
    const n = Math.max(0, Math.min(cursor + offset, log.length));
    seek(n);
    update(log[n]?.line ?? '', 'history');
  }
  function complete() {
    const result = completion(cwd, line);
    if (result) update(result, 'completion');
    else {
      notify(true);
      input.current?.focus();
    }
  }
  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!line.trim()) return;
    const event = runLine(cwd, line);
    if ('error' in event) record([...log, { line, output: '', error: event.error }]);
    else {
      record([...log, { line, output: event.output }]);
      if (event.cmd === 'cd') move(event.to);
      if (
        next?.match({
          ...event,
          completed: origin === 'completion',
          recalled: origin === 'history' && line === log.at(-1)?.line,
        })
      ) {
        advance(progress + 1);
        if (progress + 1 === tasks.length) onSuccess();
      }
    }
    seek(log.length + 1);
    update('');
  }
  return (
    <>
      <div className="flex split wrap">
        <span className="tag">
          {t('Шаги', 'Steps')} · {progress}/{tasks.length}
        </span>
        <button
          className="link navReset"
          onClick={() => {
            move(current.start);
            advance(0);
            record([]);
            seek(0);
            update('');
          }}
        >
          {t('Начать заново', 'Reset exercise')}
        </button>
      </div>
      <form onSubmit={submit} className="launchCode navShell">
        <small>{t('Текущая папка', 'Current directory')}</small>
        <pre>
          <samp className="cwd">{cwd}</samp>
        </pre>
        <div className="historyLog" role="log">
          {log.slice(-5).map((row, i) => (
            <pre key={log.length + i}>
              <code>$ {row.line}</code>
              {row.output && <samp>{'\n' + row.output}</samp>}
              {row.error && <span>{'\n' + t(...problems[row.error])}</span>}
            </pre>
          ))}
        </div>
        <div className="launchInput">
          <span aria-hidden>$</span>
          <input
            id="bashInput"
            aria-label={t('Учебная команда', 'Practice command')}
            ref={input}
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            maxLength={100}
            value={line}
            onChange={(e) => {
              update(e.target.value);
              seek(log.length);
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
                e.preventDefault();
                recall(e.key === 'ArrowUp' ? -1 : 1);
              }
            }}
          />
          <button disabled={!line.trim()}>{t('Выполнить', 'Run')} ↵</button>
        </div>
        <div className="navKeys flex wrap">
          <button type="button" onClick={complete}>
            Tab · {t('Дополнить', 'Complete')}
          </button>
          <button type="button" disabled={!cursor} onClick={() => recall(-1)}>
            ↑ {t('Назад', 'Back')}
          </button>
          <button type="button" disabled={cursor === log.length} onClick={() => recall(1)}>
            ↓ {t('Вперёд', 'Forward')}
          </button>
        </div>
        <div role="status">
          {notice
            ? t(...problems.completion)
            : next
              ? t(next.ru, next.en)
              : t('Готово. Ответьте на вопрос ниже.', 'Done. Answer the question below.')}
        </div>
      </form>
    </>
  );
}

export function NavigationLab({ t }: { t: Translate }) {
  return (
    <section className="card stack realLab">
      <span className="tag">{t('Самостоятельная работа · Linux', 'Independent practice · Linux')}</span>
      <h2>{t('Два маршрута к одной папке', 'Two routes to one directory')}</h2>
      <p>
        {t(
          'В настоящем терминале Linux выполните pwd и запишите исходный адрес. Используйте существующие каталоги /usr и /usr/bin. Создавать файлы не потребуется.',
          'Run pwd in a real Linux terminal and note your starting path. Use the existing /usr and /usr/bin directories. No new files are needed.',
        )}
      </p>
      <details>
        <summary>{t('Как возобновить и остановить Codespaces', 'How to resume and stop Codespaces')}</summary>
        <p>
          <a className="link" href="https://github.com/settings/billing" target="_blank" rel="noreferrer">
            {t('Проверить квоту', 'Check usage')} ↗
          </a>
        </p>
        <GuideShot t={t} kind="quota" />
        <p>
          {t(
            'Откройте список сред, нажмите имя своей учебной среды и выберите Terminal → New Terminal. В конце занятия сохраните работу и в меню … выберите Stop codespace.',
            'Open your list, click the name of the practice codespace and select Terminal → New Terminal. Save your work at the end and choose Stop codespace in the … menu.',
          )}
        </p>
        <a className="link" href="https://github.com/codespaces" target="_blank" rel="noreferrer">
          GitHub Codespaces ↗
        </a>
        <GuideShot t={t} kind="stop" />
      </details>
      <ol>
        <li>
          {t(
            'Из домашнего каталога перейдите в /usr/bin одной командой. Запишите вывод pwd.',
            'From home, enter /usr/bin with one command. Record the output of pwd.',
          )}
        </li>
        <li>
          {t(
            'Вернитесь домой. Теперь пройдите через корень, usr и bin отдельными командами. Сравните результат pwd с первым.',
            'Return home. Now visit the root, usr and bin in separate steps. Compare pwd with the first result.',
          )}
        </li>
        <li>
          {t(
            'Поднимитесь к родителю, проверьте его адрес и вернитесь домой. Если работаете в Codespaces, остановите среду после занятия.',
            'Go up one level, check the path and go home. If using Codespaces, stop the environment after practice.',
          )}
        </li>
      </ol>
      <details>
        <summary>{t('Проверить себя', 'Check your work')}</summary>
        <div className="launchCode">
          <pre>
            <code>
              {'cd ~\ncd /usr/bin\npwd\n\ncd ~\ncd /\ncd usr\ncd bin\npwd\n\ncd ..\npwd\ncd ~\npwd'}
            </code>
          </pre>
        </div>
        <p>
          {t(
            'Первые две проверки дают /usr/bin, третья — /usr, последняя — ваш домашний каталог. Начальный адрес в Codespaces часто отличается от домашнего. Объясните, почему cd bin из /usr и из домашнего каталога может дать разные результаты.',
            'Expect /usr/bin twice, then /usr and your home directory. In Codespaces, your starting location often differs from home. Explain why cd bin from /usr and from your home can give different results.',
          )}
        </p>
      </details>
    </section>
  );
}
