import type { PythonLesson } from '../data/python';
import { matchPractice } from '../lib/practice';
import { PythonLab } from './PythonPractice';
import { assessmentTitle } from '../data/assessments';
import React, { useState } from 'react';
import type { Pair, Translate } from '../lib/course';
import type { Workshop } from '../data/available';
import records from '../data/labs.json';
type TextProps = { t: Translate; pair: (p: Pair) => React.ReactNode };
export function FillPractice({
  entry,
  python,
  t,
  pair,
  onSuccess,
}: TextProps & {
  python?: PythonLesson | null;
  entry: Pick<Workshop, 'blank' | 'hint' | 'command'>;
  onSuccess: () => void;
}) {
  const [before, key, after, out] = entry.blank;
  const [value, setValue] = useState('');
  const [trial, attempt] = useState('');
  const multiline = !!python && entry.command.includes('\n');
  const ok = python ? !!matchPractice(trial, entry.blank, python.taskMode) : trial === key;
  const props = {
    id: 'part',
    autoComplete: 'off',
    autoCorrect: 'off',
    autoCapitalize: 'off',
    spellCheck: false,
    value,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValue(e.target.value);
      attempt('');
    },
  };

  return (
    <form
      className="launchCode fillPractice"
      onSubmit={(e) => {
        e.preventDefault();
        attempt(python ? value : value.trim());
        if (python ? matchPractice(value, entry.blank, python.taskMode) : value.trim() === key) onSuccess();
      }}
    >
      <label htmlFor="part">
        {python
          ? t(
              'Впишите пропуск или вставьте весь образец с заполненным пропуском.',
              'Enter the missing part or paste the entire completed example.',
            )
          : t('Введите только пропущенный фрагмент вместо ___', 'Enter only the missing part marked ___')}
      </label>
      <pre>
        <code>
          {before}
          <mark>{ok ? key : '___'}</mark>
          {after}
        </code>
      </pre>
      {multiline && (
        <small id="multiHelp">
          {t(
            'Сохраняйте отступы. Enter добавляет строку. Для проверки нажмите кнопку или Ctrl+Enter (на Mac ⌘+Enter).',
            'Preserve indentation. Enter adds a line. Click Check or use Ctrl+Enter (⌘+Enter on Mac).',
          )}
        </small>
      )}
      <div className="launchInput">
        {multiline ? (
          <textarea
            {...props}
            aria-describedby="multiHelp"
            rows={Math.min(9, entry.command.split('\n').length)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                e.preventDefault();
                e.currentTarget.form?.requestSubmit();
              }
            }}
          />
        ) : (
          <input {...props} maxLength={python ? Math.max(500, entry.command.length * 2) : 100} />
        )}
        <button disabled={!value.trim()}>{t('Проверить', 'Check')} ↵</button>
      </div>
      <div role="status">
        {trial &&
          (ok ? (
            <>
              <small>
                {python
                  ? t(
                      'Верно. Ниже открыт вопрос для самопроверки.',
                      'Correct. Continue to the question below.',
                    )
                  : t('Верно. Ожидаемый результат', 'Correct. Expected result')}
              </small>
              <pre>
                <samp>{python?.outcome ? pair(python.outcome) : out}</samp>
              </pre>
            </>
          ) : python && /^(?:\$\s|>>>)/.test(trial.trimStart()) ? (
            t(
              'Уберите знак приглашения $ или >>>. Он показывает режим ввода и не входит в ответ.',
              'Remove the $ or >>> prompt. It indicates the input mode and is not part of the answer.',
            )
          ) : python && trial.includes('___') ? (
            t(
              'Замените ___ в образце или введите только недостающую часть.',
              'Replace ___ in the example or enter the missing part alone.',
            )
          ) : !python && trial === entry.command ? (
            t('Введите только часть на месте пропуска.', 'Enter just the missing part.')
          ) : trial.toLowerCase() === key.toLowerCase() ? (
            t('Проверьте регистр букв.', 'Check letter case.')
          ) : (
            <>
              {python
                ? t('Ответ отличается от образца. ', 'This differs from the expected answer. ')
                : t('Проверьте фрагмент. ', 'Check the fragment. ')}
              {pair(entry.hint)}
            </>
          ))}
      </div>
    </form>
  );
}
type Lab = { task: Pair; setup: string; solution: string; check: Pair };
const labs = records as unknown as Record<string, Lab>;
export function Lab({ id, t, pair }: TextProps & { id: string }) {
  if (id.startsWith('02.')) return <PythonLab id={id} t={t} pair={pair} />;
  const lab = labs[id];
  if (!lab) return null;
  const assessment = Boolean(assessmentTitle(id));
  const offline = id === '01.04.04';
  const blocks = lab.solution.split(/\n# Git[^\n]*\n/);
  return (
    <section className="card stack realLab">
      <h2>
        {assessment
          ? t('Задание', 'Task')
          : t('Самостоятельная практика', 'Independent practice') + ' · ' + id}
      </h2>
      <p>{pair(lab.task)}</p>
      {id === '01.04' && (
        <details className="gitlabExport">
          <summary>{t('Учебная выгрузка GitLab', 'Sample GitLab export')}</summary>
          <p>{pair(labs['01.04.04'].task)}</p>
          <div className="launchCode">
            <pre>
              <code>{labs['01.04.04'].setup}</code>
            </pre>
          </div>
          <a className="link" href="#lesson/01.04.04.06">
            {t('Разбор выгрузки в уроке 01.04.04.06', 'Review the export in lesson 01.04.04.06')}
          </a>
        </details>
      )}
      <small>
        {t(
          'Самопроверка. Портал не получает файлы или результаты внешней работы.',
          'Self-assessed. The portal does not receive external files or results.',
        )}
      </small>
      {!offline && (
        <p>
          {pair([
            'В отдельном терминале Bash выполните первую строку. Убедитесь, что pwd показывает новую временную папку. Если переход не удался, остановитесь. Подготовку выполняйте по строкам один раз. Сохраните нужные результаты до закрытия среды.',
            'Run the first line in a separate Bash terminal. Confirm pwd shows a new temporary directory. Stop if the directory change failed. Run the setup lines once. Save your results before closing the environment.',
          ])}
        </p>
      )}
      <div className="launchCode">
        <small>{offline ? t('Учебная выгрузка', 'Sample export') : t('Подготовка', 'Setup')}</small>
        <pre>
          <code>
            {offline ? '' : 'cd "$(mktemp -d)" && pwd\n'}
            {lab.setup}
          </code>
        </pre>
      </div>
      {assessment && <h2>{t('Как проверить результат', 'How to check your work')}</h2>}
      <p>{pair(lab.check)}</p>
      <details>
        <summary>{t('Сверить своё решение', 'Compare your solution')}</summary>
        {blocks.map((code, i) => (
          <div className="launchCode" key={i}>
            {blocks.length > 1 && (
              <small>
                {
                  [
                    t('Локальный конфликт', 'Local conflict'),
                    t('В отдельном клоне GitHub на main', 'In a separate GitHub clone on main'),
                    t('В отдельном клоне GitLab на main', 'In a separate GitLab clone on main'),
                  ][i]
                }
              </small>
            )}
            <pre>
              <code>{code}</code>
            </pre>
          </div>
        ))}
      </details>
      {!offline && (
        <a className="link" href="#lesson/01.01.01.04">
          {t('Codespaces · квота и остановка после занятия', 'Codespaces · quota and shutdown')}
        </a>
      )}
    </section>
  );
}
