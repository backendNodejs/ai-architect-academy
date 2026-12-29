import type { Pair } from '../lib/course';
import records from './labs.json';

// The keys belong to courses. Unit practice uses longer keys in the same source.
const titles: Partial<Record<keyof typeof records, Pair>> = {
  '01.01': ['Анализ журнала в Linux', 'Analyse a Linux log'],
  '01.02': ['Скрипт подсчёта ошибок на Bash', 'Count errors with a Bash script'],
  '01.03': ['Публикация и восстановление файлов в Git', 'Publish and recover files in Git'],
  '01.04': ['Разрешение конфликта, Pull Request и Merge Request', 'Resolve a conflict and open a PR and MR'],
};
export const assessmentTitle = (id: string) =>
  Object.hasOwn(titles, id) ? titles[id as keyof typeof records] : undefined;
export const assessmentRoute = (id: string) => '#assessment/' + id;
