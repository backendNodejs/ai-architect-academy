import React from 'react';
import type { Pair, Translate } from '../lib/course';
import type { PythonLesson, PythonPlace } from '../data/python';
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
        label={t(
          'Bash во встроенном терминале VS Code · по одной строке',
          'Bash in the VS Code terminal · one line at a time',
        )}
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
type Props = { entry: PythonLesson; id: string; t: Translate; pair: (p: Pair) => React.ReactNode };
const namedExamples: Record<string, string> = {
  '02.01.01.03': 'hello.py',
  '02.01.01.05': 'steps.py',
  '02.04.04.03': 'demo.py',
  '02.06.03.01': 'test_total.py',
};
const places: Record<PythonPlace, Pair> = {
  shell: ['Bash · встроенный терминал VS Code', 'Bash · VS Code integrated terminal'],
  palette: ['VS Code · палитра команд', 'VS Code · Command Palette'],
  toml: ['Редактор VS Code · файл pyproject.toml', 'VS Code editor · pyproject.toml'],
  keys: ['VS Code · клавиши отладчика', 'VS Code · debugger shortcuts'],
  repl: ['Интерактивная консоль Python · после >>>', 'Interactive Python console · after >>>'],
  debug: ['Редактор VS Code · файл Python для отладки', 'VS Code editor · Python file to debug'],
  script: ['Редактор VS Code · файл Python', 'VS Code editor · Python file'],
  pytest: ['Редактор VS Code · файл теста pytest', 'VS Code editor · pytest file'],
};
function ModeHelp({ t }: { t: Translate }) {
  return (
    <details>
      <summary>
        {t('Где вводить код и как вернуться к Bash', 'Where to type and how to return to Bash')}
      </summary>
      <p>
        {t(
          'В GitHub Codespaces откройте VS Code в браузере. В редакторе пишите код файла .py без знаков приглашения. Сохраните его. Для команд выберите Terminal → New Terminal.',
          'Open your codespace in VS Code in the browser. Type .py code in the editor without prompt symbols and save. For commands choose Terminal → New Terminal.',
        )}
      </p>
      <p>
        {t(
          'В терминале после $ команды читает Bash. Команда python3 без аргументов откроет консоль Python с приглашением >>>. Для возврата к Bash введите exit() и нажмите Enter. В Linux можно нажать Ctrl+D на пустой строке >>>.',
          'At $ Bash reads commands. Running python3 without arguments opens the >>> Python prompt. Type exit() and press Enter to return to Bash. In Linux you can also press Ctrl+D on an empty >>> line.',
        )}
      </p>
      <p>
        {t(
          'При ошибке can’t open file проверьте текущую папку командой pwd, затем список файлов командой ls. Если программа ждёт ввод, введите данные без кавычек, по одной строке.',
          'For a can’t open file error check the directory with pwd and list files with ls. If the program waits for input, supply the data without quotes one line at a time.',
        )}
      </p>
      <a className="link" href="#lesson/01.01.01.04">
        {t('Как запустить VS Code в GitHub Codespaces', 'Launch VS Code in GitHub Codespaces')}
      </a>
    </details>
  );
}
const commandFor = (file: string, testing: boolean) =>
  (testing ? 'python3 -m pytest -q ' : 'python3 ') + file;
export function RunExample({ entry: e, id, t, pair }: Props) {
  const mode = e.exampleMode;
  const first = id === '02.01.01.01';
  const file =
    namedExamples[id] ?? (mode === 'pytest' ? 'test_' : 'example_') + id.replaceAll('.', '_') + '.py';
  const saved = ['script', 'debug', 'pytest'].includes(mode);
  const interactive = mode === 'repl';
  const label = t(...places[mode]);
  const fault = /^(?:\w*Error|StopIteration)(:|$)/m.test(e.result);
  return (
    <>
      {first ? (
        <div className="pythonGuide">
          <strong>{t('Сначала проверьте приглашение', 'Check the prompt first')}</strong>
          <p>
            <code>$</code> {t('— введите команду ниже целиком.', '— type the complete command below.')}
          </p>
          <p>
            <code>{'>>>'}</code>{' '}
            {t(
              '— уже запущен Python. Введите exit(), нажмите Enter и дождитесь приглашения Bash. Затем введите команду ниже.',
              '— Python is already running. Enter exit(), press Enter and wait for Bash before typing the command below.',
            )}
          </p>
          <a className="link" href="#lesson/01.01.01.04">
            {t('Как открыть VS Code в GitHub Codespaces', 'Open VS Code in GitHub Codespaces')}
          </a>
        </div>
      ) : (
        <ModeHelp t={t} />
      )}
      {id.startsWith('02.06.') && <TestSetup t={t} />}
      {e.setupFile && (
        <>
          <p>
            {t(
              'В отдельной учебной папке создайте файл с указанным именем. Сохраните код перед выполнением команды.',
              'Create the named file in a separate practice folder. Save the code before running the command.',
            )}
          </p>
          <Snippet
            label={t('Редактор VS Code · ', 'VS Code editor · ') + e.setupFile.name}
            code={e.setupFile.code}
          />
          <FileLink
            file={e.setupFile.name}
            code={e.setupFile.code}
            label={t('Скачать исходный файл', 'Download source file')}
          />
        </>
      )}
      {fault && (
        <b>
          {t(
            'Ошибка запланирована. Найдите её тип в последней строке сообщения.',
            'This error is intentional. Locate its type on the last line.',
          )}
        </b>
      )}
      {saved && (
        <small>
          {t(
            'Создайте файл в отдельной учебной папке, вставьте код и сохраните. Можно скачать файл и перетащить в Explorer в VS Code.',
            'Create a file in a separate practice folder, paste the code and save. You can also download the file and drag it to VS Code Explorer.',
          )}
        </small>
      )}
      <Snippet
        label={
          label +
          (saved
            ? ' · ' + file
            : mode === 'shell'
              ? t(' · $ не вводите, выполняйте по строкам', ' · omit $, run one line at a time')
              : '')
        }
        code={e.example}
      />
      {(saved || interactive) && (
        <FileLink
          file={file}
          code={e.example}
          label={
            interactive
              ? t('Файл для второго запуска', 'File for the second run')
              : t('Скачать пример', 'Download example')
          }
        />
      )}
      {saved && mode !== 'debug' && (
        <Snippet
          label={t(
            'Запуск · Bash в терминале VS Code, из папки файла',
            'Run · Bash in VS Code terminal, from the file directory',
          )}
          code={commandFor(file, mode === 'pytest')}
        />
      )}
      {mode === 'debug' && (
        <div className="pythonGuide">
          <b>{t('Отладчик VS Code', 'VS Code debugger')}</b>
          <p>
            {id.endsWith('.03')
              ? t(
                  'Поставьте точку останова на строке result = scale(n).',
                  'Set a breakpoint on result = scale(n).',
                )
              : t(
                  'Щёлкните слева от номера второй строки, чтобы поставить точку останова.',
                  'Click the gutter next to line two to set a breakpoint.',
                )}
          </p>
          <p>
            {t(
              'Выберите Run → Start Debugging, затем Python Debugger → Python File, если VS Code просит конфигурацию. Остановка происходит до выполнения отмеченной строки. Выполните шаги из разбора, затем Continue для получения вывода.',
              'Choose Run → Start Debugging, then Python Debugger → Python File if asked for a configuration. Execution pauses before the marked line. Follow the walkthrough, then Continue for output.',
            )}
          </p>
        </div>
      )}
      <UserInput value={e.input} t={t} />
      <div className="launchCode">
        <small>
          {e.exampleOutcome
            ? t('Что изменится', 'What changes')
            : mode === 'palette'
              ? t('Пример выбранной версии', 'Example of a selected version')
              : fault
                ? t('Ожидаемый тип ошибки', 'Expected error type')
                : t('Пример результата', 'Sample result')}
        </small>
        <pre>
          <samp>{e.exampleOutcome ? pair(e.exampleOutcome) : e.result}</samp>
        </pre>
      </div>
      {first && (
        <details>
          <summary>
            {t(
              'Почему возник NameError или command not found?',
              'Why did I get NameError or command not found?',
            )}
          </summary>
          <p>{pair(e.why)}</p>
          <p>
            {t(
              'Если Bash пишет command not found, выполните command -v python3. Пустой результат означает, что оболочка не нашла программу. Проверьте, что открыли нужную среду с установленным Python.',
              'If Bash reports command not found, run command -v python3. No result means the shell could not locate the program. Check that you opened the intended environment with Python installed.',
            )}
          </p>
        </details>
      )}
    </>
  );
}
export function PythonTask({ entry: e, id, t, pair }: Props) {
  const [before, , after, result] = e.blank;
  const mode = e.taskMode;
  const test = mode === 'pytest';
  const file = (test ? 'test_task_' : 'task_') + id.replaceAll('.', '_') + '.py';
  return (
    <>
      <small>
        {t(
          'Тренажёр на странице сравнивает текст с образцом. Код здесь не запускается. Не вводите секреты.',
          'The on-page trainer compares text with the example. It does not execute code. Do not enter secrets.',
        )}
      </small>
      <UserInput value={e.answerInput} t={t} />
      <div className="launchCode">
        <small>
          {t('Где используется ответ', 'Where the answer belongs')} · {t(...places[mode])}
        </small>
        <br />
        <small>{t('Ожидаемый результат', 'Expected result')}</small>
        <pre>
          <samp>{e.outcome ? pair(e.outcome) : result}</samp>
        </pre>
      </div>
      {(mode === 'script' || test) && (
        <details>
          <summary>{t('Как проверить задание в VS Code', 'Try the exercise in VS Code')}</summary>
          <p>
            {t(
              'Замените ___ в файле, сохраните его и выполните команду в Bash из папки файла.',
              'Replace ___ in the file, save and run this in Bash from the same directory.',
            )}
          </p>
          <FileLink
            file={file}
            code={before + '___' + after}
            label={t('Скачать заготовку', 'Download starter')}
          />
          <Snippet
            label={t(
              'Запуск · Bash во встроенном терминале VS Code',
              'Run · Bash in the VS Code integrated terminal',
            )}
            code={commandFor(file, test)}
          />
        </details>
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
      <ModeHelp t={t} />
      {id.startsWith('02.06') && <TestSetup t={t} />}
      <FileLink file={lab.filename} code={lab.starter} label={t('Скачать заготовку', 'Download starter')} />
      <Snippet label={lab.filename} code={lab.starter} />
      <Snippet
        label={t('Запуск · Bash во встроенном терминале VS Code', 'Run · Bash in the VS Code terminal')}
        code={lab.run}
      />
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
