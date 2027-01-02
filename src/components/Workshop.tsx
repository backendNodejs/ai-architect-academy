import { matchPractice } from '../lib/practice';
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
}: TextProps & { entry: Workshop; onSuccess: () => void }) {
  const [before, key, after, out] = entry.blank;
  const [value, setValue] = useState('');
  const [trial, attempt] = useState('');
  const ok = matchPractice(trial, entry.blank, 'shell');
  const multiline = entry.command.includes('\n');
  const Input = multiline ? 'textarea' : 'input';
  return (
    <form
      className="launchCode fillPractice"
      onSubmit={(e) => {
        e.preventDefault();
        attempt(value);
        if (matchPractice(value, entry.blank, 'shell')) onSuccess();
      }}
    >
      <label htmlFor="part">
        {t(
          'Введите фрагмент вместо ___ или всё решение целиком',
          'Enter the missing part marked ___ or the complete solution',
        )}
      </label>
      <pre>
        <code>
          {before}
          <mark>{ok ? key : '___'}</mark>
          {after}
        </code>
      </pre>
      <div className="launchInput">
        <Input
          id="part"
          rows={multiline ? Math.min(9, entry.command.split('\n').length + 1) : undefined}
          onKeyDown={(e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
            if (multiline && e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
              e.preventDefault();
              if (value.trim()) e.currentTarget.form?.requestSubmit();
            }
          }}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          maxLength={4096}
          value={value}
          onChange={(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
            setValue(e.target.value);
            attempt('');
          }}
        />
        <button disabled={!value.trim()}>
          {t('Проверить', 'Check')} {multiline ? 'Ctrl/⌘ + Enter' : '↵'}
        </button>
      </div>
      <div role="status">
        {trial &&
          (ok ? (
            <>
              <small>
                {t('Верно. Результат задания или ожидаемое состояние', 'Correct. Expected output or state')}
              </small>
              <pre>
                <samp>{out}</samp>
              </pre>
            </>
          ) : /^\s*(\$ |>>> )/.test(trial) ? (
            t('Уберите знак приглашения перед командой.', 'Remove the prompt before the command.')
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
const evidence: Record<string, [Pair, Pair]> = {
  '01.01': [
    [
      'Приложите исходный учебный журнал, отчёт и команду проверки исходника. cmp сравнивает два файла по байтам и молчит при совпадении.',
      'Keep the sample log, report and source check. cmp compares files byte by byte and is silent on a match.',
    ],
    [
      'Добавьте в тестовую копию INFO ERROR и ERROR retry. В отчёте должна появиться ровно одна новая строка. Объясните роль пробела после ERROR.',
      'Add INFO ERROR and ERROR retry to a test copy. Expect exactly one extra line in the report. Explain the space after ERROR.',
    ],
  ],
  '01.02': [
    [
      'К скрипту приложите таблицу с колонками «вход», «обычный вывод», «ошибки», «код завершения». Сохраните $? сразу после запуска.',
      'Attach a table of inputs, stdout, stderr and exit status to the script. Read $? immediately after each run.',
    ],
    [
      'Передайте каталог вместо файла. Ожидается статус 2, диагностика и отсутствие числа. Если вышло 0, проверьте условие -f.',
      'Pass a directory in place of a file. Expect status 2, a diagnostic and no count. For 0 inspect -f.',
    ],
  ],
  '01.03': [
    [
      'Зафиксируйте идентификатор коммита, статус второй копии и способ восстановления README. Отдельно укажите локальную проверку и публикацию, если она была.',
      'Record the commit ID, second copy status and README recovery steps. Distinguish the local check from an actual publication.',
    ],
    [
      'Создайте ещё один файл run.tmp и выполните git check-ignore -v run.tmp. Найдите правило, которое охватывает оба временных файла.',
      'Create another file run.tmp and run git check-ignore -v run.tmp. Find the rule matching both temporary files.',
    ],
  ],
  '01.04': [
    [
      'Сообщение CONFLICT во время подготовки ожидаемо. Сохраните граф после решения, принятое ограничение и аргументы для ревью. Отметьте, какие запросы открывали в действительности.',
      'Expect CONFLICT in setup. Keep the resolved graph, chosen limit and reasoning for review. Identify which requests you actually opened.',
    ],
    [
      'Представьте, что появилась новая правка после успешного теста. Найдите проверку именно её коммита. Если проверки ещё нет, укажите, чего ждёте перед слиянием.',
      'Imagine an edit after a passing test. Find a run for that precise commit. If none exists, identify what has to happen before merging.',
    ],
  ],
};
const labs = records as unknown as Record<string, Lab>;
export function Lab({ id, t, pair }: TextProps & { id: string }) {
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
      {evidence[id] && (
        <>
          <h3>{t('Что оставить для портфолио', 'Portfolio evidence')}</h3>
          <p>{pair(evidence[id][0])}</p>
          <details>
            <summary>{t('Дополнительная проверка на новых данных', 'Extra check with new inputs')}</summary>
            <p>{pair(evidence[id][1])}</p>
          </details>
        </>
      )}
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
