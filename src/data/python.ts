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

export type PythonPlace = 'shell' | 'palette' | 'toml' | 'keys' | 'script' | 'pytest' | 'debug' | 'repl';
export type PythonLesson = Omit<Workshop, 'transfer'> & {
  py: true;
  input?: string;
  answerInput?: string;
  quizInput?: string;
  quizCode?: string;
  exampleMode: PythonPlace;
  taskMode: PythonPlace;
  outcome?: Pair;
  exampleOutcome?: Pair;
  setupFile?: { name: string; code: string };
};
type Row = Omit<PythonLesson, 'py' | 'goal' | 'command' | 'source' | 'theory'> & {
  explain: Pair;
  steps?: Pair[];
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
  return rows[id].map(({ source, explain, steps, ...row }) => {
    const [left, key, right] = row.blank;
    return {
      ...row,
      py: true,
      goal: explain,
      theory: steps ?? [],
      command: left + key + right,
      source: references[source] as PythonLesson['source'],
    };
  });
}
