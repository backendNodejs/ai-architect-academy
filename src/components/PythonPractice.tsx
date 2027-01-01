import React from 'react';
import type { Pair, Translate } from '../lib/course';
import type { PythonLesson } from '../data/python';
import records from '../data/python/labs.json';

type Lab = { task: Pair; filename: string; starter: string; solution: string; run: string; check: Pair };
const labs = records as unknown as Record<string, Lab>;

function FileLink({ file, code, label }: { file: string; code: string; label: string }) {
  return (
    <a
      className="link pythonFile"
      download={file}
      href={'data:text/plain;charset=utf-8,' + encodeURIComponent(code + '\n')}
    >
      {label} ↓ {file}
    </a>
  );
}
function Snippet({ code, label }: { code: string; label: string }) {
  return (
    <div className="launchCode">
      <small>{label}</small>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}
export function UserInput({ value, t }: { value?: string; t: Translate }) {
  return value !== undefined ? (
    <Snippet
      label={t('Вводите по строке, нажимая Enter', 'Type each line and press Enter')}
      code={value || '↵'}
    />
  ) : null;
}
function TestSetup({ t }: { t: Translate }) {
  return (
    <details>
      <summary>{t('Как подготовить инструменты в новой папке', 'Set up tools in a fresh directory')}</summary>
      <Snippet
        label={t('Терминал Linux · выполните по строкам', 'Linux terminal · run one line at a time')}
        code={
          'python3 -m venv .venv\nsource .venv/bin/activate\npython -m pip install pytest ruff pyright coverage'
        }
      />
      <p>
        {t(
          'При следующем открытии терминала в этой папке достаточно второй команды.',
          'Next time you open a terminal in this directory, repeat only line two.',
        )}
      </p>
    </details>
  );
}
type Props = { entry: PythonLesson; id: string; t: Translate };
const namedExamples: Record<string, string> = {
  '02.01.01.03': 'hello.py',
  '02.01.01.05': 'steps.py',
  '02.04.04.03': 'demo.py',
  '02.06.03.01': 'test_total.py',
};
export function RunExample({ entry, id, t }: Props) {
  const test = entry.example.includes('def test_');
  const file = namedExamples[id] ?? (test ? 'test_' : 'example_') + id.replaceAll('.', '_') + '.py';
  return (
    <>
      {id === '02.01.01.01' && (
        <a className="link" href="#lesson/01.01.01.04">
          {t('Как открыть терминал Linux в Codespaces', 'Open a Linux terminal in Codespaces')}
        </a>
      )}
      {id === '02.01.01.02' && (
        <p>
          {t(
            'В проводнике VS Code нажмите «Новый файл», введите hello.py и нажмите Enter. В разделе Extensions (Ctrl+Shift+X) найдите ms-python.python и выберите Install, если расширение ещё не установлено.',
            'In VS Code Explorer select New File, type hello.py and press Enter. Under Extensions (Ctrl+Shift+X) find ms-python.python and choose Install if needed.',
          )}
        </p>
      )}
      {id.startsWith('02.06.') && <TestSetup t={t} />}
      {!entry.textExample && (
        <>
          <div className="flex wrap split">
            <FileLink file={file} code={entry.example} label={t('Скачать пример', 'Download example')} />
            <a className="link" href="#lesson/01.01.01.04">
              {t('Как открыть Codespaces', 'Open Codespaces')}
            </a>
          </div>
          <small>
            {t(
              'Сохраните файл в отдельной учебной папке. В Codespaces перетащите его в проводник VS Code. В терминале этой папки выполните команду',
              'Save in a separate study folder. In Codespaces, drag the file into VS Code Explorer. Run this from the same directory',
            )}{' '}
            <code>
              {test ? 'python3 -m pytest -q ' : 'python3 '}
              {file}
            </code>
          </small>
          <UserInput value={entry.input} t={t} />
          {/^(?:\w*Error|StopIteration)(:|$)/m.test(entry.result) && (
            <b>
              {t(
                'Ошибка ожидаема. Найдите её тип в последней строке сообщения.',
                'An error is expected. Look for its type on the last line.',
              )}
            </b>
          )}
        </>
      )}
    </>
  );
}
export function PythonTask({ entry, id, t }: Props) {
  const [before, , after, result] = entry.blank;
  const file =
    (entry.command.includes('def test_') ? 'test_task_' : 'task_') + id.replaceAll('.', '_') + '.py';
  return (
    <>
      <UserInput value={entry.answerInput} t={t} />
      <Snippet label={t('Ожидаемый результат', 'Expected result')} code={result} />
      {!entry.textTask && (
        <FileLink
          file={file}
          code={before + '___' + after}
          label={t('Скачать заготовку с пропуском', 'Download exercise with blank')}
        />
      )}
    </>
  );
}

export function PythonLab({ id, t, pair }: { id: string; t: Translate; pair: (p: Pair) => React.ReactNode }) {
  const lab = labs[id];
  const final = id.length === 5;
  return (
    <section className="card stack realLab">
      <h2>
        {final ? t('Задание', 'Task') : t('Самостоятельная практика', 'Independent practice') + ' · ' + id}
      </h2>
      <p>{pair(lab.task)}</p>
      <small>
        {t(
          'Сохраните заготовку в новой пустой папке. Откройте её в VS Code. Исправьте или дополните код, сохраните файл и выполните команды в терминале этой папки.',
          'Save the starter in a new empty directory. Open it in VS Code. Edit and save the code, then run the commands from this directory.',
        )}
      </small>
      {id.startsWith('02.06') && <TestSetup t={t} />}
      <FileLink file={lab.filename} code={lab.starter} label={t('Скачать заготовку', 'Download starter')} />
      <Snippet label={lab.filename} code={lab.starter} />
      <Snippet label={t('Запуск · терминал Linux', 'Run · Linux terminal')} code={lab.run} />
      <h2>{t('Как проверить результат', 'How to check your work')}</h2>
      <p>{pair(lab.check)}</p>
      <details>
        <summary>{t('Сверить своё решение', 'Compare your solution')}</summary>
        <p>
          {t(
            'Сохраните образец в другой пустой папке с исходным именем файла и повторите команды запуска.',
            'Save the reference in another empty directory with the original filename and repeat the commands.',
          )}
        </p>
        <FileLink file={lab.filename} code={lab.solution} label={t('Скачать решение', 'Download solution')} />
        <Snippet label={lab.filename} code={lab.solution} />
      </details>
      <small>
        {t(
          'Самопроверка. Портал не получает файлы или результаты внешней работы.',
          'Self-assessed. The portal does not receive external files or results.',
        )}
      </small>
      <a className="link" href="#lesson/01.01.01.04">
        {t('Codespaces · квота и остановка после занятия', 'Codespaces · quota and shutdown')}
      </a>
    </section>
  );
}
