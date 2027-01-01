import type { Pair } from '../lib/course';
import type records from './labs.json';
import type pyLabs from './python/labs.json';
type Key = keyof typeof records | keyof typeof pyLabs;

// The keys belong to courses. Unit practice uses longer keys in the same source.
const titles: Partial<Record<Key, Pair>> = {
  '01.01': ['Анализ журнала в Linux', 'Analyse a Linux log'],
  '01.02': ['Скрипт подсчёта ошибок на Bash', 'Count errors with a Bash script'],
  '01.03': ['Публикация и восстановление файлов в Git', 'Publish and recover files in Git'],
  '01.04': ['Разрешение конфликта, Pull Request и Merge Request', 'Resolve a conflict and open a PR and MR'],
  '02.01': ['Калькулятор поездок со скидкой', 'Trip calculator with a discount'],
  '02.02': ['Поиск дубликатов двумя способами', 'Two duplicate detectors'],
  '02.03': ['Подготовка текстов к индексации', 'Prepare text for indexing'],
  '02.04': ['Конвертер CSV в JSON с отчётом об ошибках', 'CSV to JSON converter with error reporting'],
  '02.05': ['Валидатор с заменяемыми правилами', 'Validator with interchangeable rules'],
  '02.06': ['Как вернуть потерянный ноль при импорте', 'Restore a missing zero during import'],
  '02.07': ['Сбор ответов от трёх источников', 'Collect responses from three sources'],
};
export const assessmentTitle = (id: string) => (Object.hasOwn(titles, id) ? titles[id as Key] : undefined);
export const assessmentRoute = (id: string) => '#assessment/' + id;
