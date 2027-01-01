import { PythonLab } from './PythonPractice';
import { assessmentTitle } from '../data/assessments';
import React, { useState } from 'react';
import type { Pair, Translate } from '../lib/course';
import type { Workshop } from '../data/available';
import records from '../data/labs.json';
type TextProps = { t: Translate; pair: (p: Pair) => React.ReactNode };
export function FillPractice({
  entry,
  t,
  pair,
  onSuccess,
}: TextProps & { entry: Pick<Workshop, 'blank' | 'hint' | 'command'>; onSuccess: () => void }) {
  const [before, key, after, out] = entry.blank;
  const [value, setValue] = useState('');
  const [trial, attempt] = useState('');
  const ok = trial === key;
  return (
    <form
      className="launchCode fillPractice"
      onSubmit={(e) => {
        e.preventDefault();
        attempt(value.trim());
        if (value.trim() === key) onSuccess();
      }}
    >
      <label htmlFor="part">
        {t('Введите только пропущенный фрагмент вместо ___', 'Enter only the missing part marked ___')}
      </label>
      <pre>
        <code>
          {before}
          <mark>{ok ? key : '___'}</mark>
          {after}
        </code>
      </pre>
      <div className="launchInput">
        <input
          id="part"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          maxLength={100}
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            attempt('');
          }}
        />
        <button disabled={!value.trim()}>{t('Проверить', 'Check')} ↵</button>
      </div>
      <div role="status">
        {trial &&
          (ok ? (
            <>
              <small>{t('Верно. Ожидаемый результат', 'Correct. Expected result')}</small>
              <pre>
                <samp>{out}</samp>
              </pre>
            </>
          ) : trial === entry.command ? (
            t('Введите только часть на месте пропуска.', 'Enter just the missing part.')
          ) : trial.toLowerCase() === key.toLowerCase() ? (
            t('Проверьте регистр букв.', 'Check letter case.')
          ) : (
            <>
              {t('Проверьте фрагмент. ', 'Check the fragment. ')}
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
