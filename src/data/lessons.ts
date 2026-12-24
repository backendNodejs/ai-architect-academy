import type { Pair } from '../lib/course';

type Lesson = {
  goal: Pair;
  explain: Pair;
  file: string;
  code: string;
  trial: Pair;
  question: Pair;
  choices: Pair[];
  correct: number;
  reason: Pair;
};
export const lessons: Record<string, Lesson> = {
  '01': {
    goal: [
      'Научитесь считать ошибки в журнале и отличать пустой результат от ошибки чтения.',
      'Count errors in a log and distinguish zero matches from a failed read.',
    ],
    explain: [
      'В Bash аргумент $1 содержит первый параметр скрипта. Кавычки сохраняют путь с пробелами как одно значение. Флаг -c у grep считает строки с совпадениями, а ^ привязывает поиск к началу строки.',
      'In Bash, $1 holds the first script argument. Quoting keeps a path with spaces intact. The grep flag -c counts matching lines and ^ anchors the match to the start of a line.',
    ],
    file: 'errors.sh',
    code: `#!/usr/bin/env bash
if [[ $# != 1 || ! -f "$1" || ! -r "$1" ]]; then
  echo "Expected a readable log file" >&2
  exit 2
fi
grep -c '^ERROR ' -- "$1"
status=$?
if [[ $status == 1 ]]; then exit 0; fi
exit "$status"`,
    trial: [
      'Сохраните файл errors.sh. В журнал app.log поместите три строки из примера ниже. Выполните bash errors.sh app.log. Ожидается 1. Затем удалите строку с ошибкой и проверьте ответ 0. Для отсутствующего файла проверьте код возврата 2 командой echo $?.',
      'Save errors.sh. Write the three sample lines below into app.log. Run bash errors.sh app.log. Expect 1. Remove the error line and check for 0. For a missing file, inspect exit code 2 with echo $?.',
    ],
    question: [
      'Почему строка INFO previous ERROR не будет посчитана?',
      'Why is the line INFO previous ERROR ignored?',
    ],
    choices: [
      ['Флаг -c исключает сообщения INFO.', 'The -c flag excludes INFO.'],
      ['Шаблон требует ERROR в начале строки.', 'The pattern requires ERROR at the start.'],
      ['grep смотрит только на последнюю строку.', 'grep only reads the last line.'],
    ],
    correct: 1,
    reason: [
      'Символ ^ проверяет начало строки. Флаг -c меняет только вид результата.',
      'The ^ anchor checks the beginning of a line. The -c flag only changes the output.',
    ],
  },
  '03': {
    goal: [
      'Сравните последовательное ожидание и совместный запуск двух запросов.',
      'Compare sequential waits with running two requests concurrently.',
    ],
    explain: [
      'При await выполнение текущей корутины может приостановиться. Пока она ждёт ответ, цикл событий способен продолжить другую задачу. gather запускает переданные корутины вместе и сохраняет порядок результатов.',
      'An await may suspend the current coroutine. The event loop can then run another task. gather schedules the supplied coroutines together and preserves the order of results.',
    ],
    file: 'requests_demo.py',
    code: `import asyncio
from time import perf_counter

async def fetch(name, delay):
    await asyncio.sleep(delay)
    return name

async def main():
    start = perf_counter()
    results = await asyncio.gather(fetch("A", 0.3), fetch("B", 0.1))
    print(results, round(perf_counter() - start, 2))

asyncio.run(main())`,
    trial: [
      'Запустите файл в терминале Python 3. Сравните время с двумя последовательными await. Добавьте третий запрос с задержкой в секунду и ограничьте его через asyncio.wait_for. Обработайте тайм-аут.',
      'Run the file with Python 3. Compare it to two sequential awaits. Add a third request with a one-second delay, wrap it in asyncio.wait_for and handle the timeout.',
    ],
    question: ['В каком порядке вернутся результаты gather?', 'In which order will gather return results?'],
    choices: [
      ['A, B', 'A, B'],
      ['B, A', 'B, A'],
      ['Порядок случаен', 'Random order'],
    ],
    correct: 0,
    reason: [
      'Результаты идут в порядке аргументов, даже если B завершится раньше.',
      'Results follow the argument order, even when B finishes first.',
    ],
  },
  '12': {
    goal: [
      'Исключите ошибочные строки с явным учётом каждой причины.',
      'Account for every rejected row and its reason.',
    ],
    explain: [
      'Сначала проверьте тип данных. Затем удалите повторы и отберите период. При таком порядке каждую строку можно отнести ровно к одной группе.',
      'Validate types first, then remove duplicates and filter the period. Each input record then belongs to exactly one outcome.',
    ],
    file: 'pipeline.py',
    code: `from collections import Counter

def filter_days(rows):
    seen, counts = set(), Counter()
    for day in rows:
        if type(day) is not int:
            counts["invalid"] += 1
        elif day in seen:
            counts["duplicate"] += 1
        else:
            seen.add(day)
            counts["kept" if 1 <= day <= 90 else "outside"] += 1
    return counts

rows = [*range(1, 91), None, "4", False, 1, 2, 3, 4, 5, 0, 91]
assert filter_days(rows) == dict(kept=90, invalid=3, duplicate=5, outside=2)
print(filter_days(rows))`,
    trial: [
      'Проверьте баланс 100 строк. Измените верхнюю границу на 89. Прежде чем запускать код, запишите новые числа принятых строк и исключений.',
      'Check the balance of 100 rows. Change the upper limit to 89 and predict how many rows will be kept and excluded before running the code.',
    ],
    question: [
      'Сколько строк окажется вне периода при границе 89?',
      'How many rows will fall outside a range ending at 89?',
    ],
    choices: [
      ['1', '1'],
      ['2', '2'],
      ['3', '3'],
    ],
    correct: 2,
    reason: [
      'Вне диапазона оказываются 0, 90 и 91. Дубликаты не считаются дважды.',
      'The values 0, 90 and 91 are outside. Duplicates are counted only once.',
    ],
  },
  '23': {
    goal: [
      'Научитесь выдавать каждому пользователю только разрешённые источники.',
      'Return only authorized sources for each user.',
    ],
    explain: [
      'Проверьте организацию и роль из доверенного сеанса до выбора лучших фрагментов. Ниже упрощённый пример на списке. В сервисе примените условия в запросе к базе и повторяйте проверку при выдаче из кэша.',
      'Check the organization and role from a trusted session before taking the top passages. This is a list example. A service should enforce permissions within the database query and recheck cached answers.',
    ],
    file: 'retrieval.py',
    code: `def retrieve(session, ranked):
    allowed = [
        doc for doc in ranked
        if doc["org"] == session["org"]
        and session["role"] in doc.get("roles", [])
    ]
    return allowed[:3]

session = {"org": 1, "role": "engineer"}
docs = [{"org": 1}, {"org": 2, "roles": ["engineer"]},
        {"org": 1, "roles": ["manager"]},
        {"org": 1, "roles": ["engineer"]}]
assert retrieve(session, docs) == [docs[3]]
docs[3]["roles"] = []
assert retrieve(session, docs) == []`,
    trial: [
      'Проверьте, почему возвращается только четвёртый документ. Переставьте срез [:3] перед фильтром. Какой тест перестал проходить? Верните правильный порядок.',
      'Check why only the fourth document is returned. Move [:3] before the filter. Which test fails? Restore the correct order.',
    ],
    question: ['Когда нужно исключать закрытый отчёт?', 'When should a private report be excluded?'],
    choices: [
      ['При оформлении ссылок.', 'When formatting citations.'],
      ['При поиске, до выбора лучших фрагментов.', 'During retrieval, before selecting the top passages.'],
      ['После генерации ответа.', 'After generation.'],
    ],
    correct: 1,
    reason: [
      'Проверка прав до отбора сохраняет полезные источники и не передаёт закрытый текст модели.',
      'Filtering before selection keeps authorized sources and prevents private text from reaching the model.',
    ],
  },
};
