import type { Workshop } from './available';
import type { Pair } from '../lib/course';
import foundations from './python/01a.json';
import control from './python/01b.json';
import collections from './python/02.json';
import functions from './python/03.json';
import files from './python/04.json';
import objects from './python/05.json';
import testing from './python/06.json';
import asyncCode from './python/07.json';
import references from './python/references.json';
import units from './python/units.json';

export type PythonLesson = Omit<Workshop, 'transfer'> & {
  py: true;
  input?: string;
  answerInput?: string;
  quizInput?: string;
  quizCode?: string;
  textExample?: boolean;
  textTask?: boolean;
};
type Row = Omit<PythonLesson, 'py' | 'goal' | 'command' | 'source' | 'theory' | 'hint'> & {
  explain: Pair;
  source: keyof typeof references;
};
const rows = {
  ...foundations,
  ...control,
  ...collections,
  ...functions,
  ...files,
  ...objects,
  ...testing,
  ...asyncCode,
} as unknown as Record<string, Row[]>;
export const pythonUnits: Record<string, string> = units;
export function pythonLessons(id: string): PythonLesson[] {
  return rows[id].map(({ source, explain, ...row }) => {
    const [left, key, right] = row.blank;
    return {
      ...row,
      py: true,
      goal: explain,
      theory: [],
      command: left + key + right,
      hint: [
        'Сравните с примером выше. Длина ожидаемого фрагмента с пробелами — ' +
          key.length +
          '. Первый символ — «' +
          key[0] +
          '».',
        'Compare with the worked example. Expected length including spaces is ' +
          key.length +
          '. First character is “' +
          key[0] +
          '”.',
      ],
      source: references[source] as PythonLesson['source'],
    };
  });
}
