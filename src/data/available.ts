import { pythonLessons, pythonUnits } from './python';
import { unit, lessons, type Entry } from './firstLaunch';
import { navigation, navigationLessons } from './navigation';
import type { Pair } from '../lib/course';
import curriculum from './curriculum.json';
import linux from './linuxLessons.json';
import bash from './bashLessons.json';
import git from './gitLessons.json';
import team from './teamLessons.json';

export type Workshop = Omit<Entry, 'fail'> & {
  blank: [string, string, string, string];
  transfer: [Pair, Pair];
};
const workshops = { ...linux, ...bash, ...git, ...team } as unknown as Record<string, Workshop[]>;
const unitTitles: Record<string, string> = {
  '01.01.03': 'Files and directories',
  '01.01.04': 'Text search',
  '01.01.05': 'Streams',
  '01.01.06': 'Permissions and programs',
  '01.01.07': 'Processes and resources',
  '01.02.01': 'Scripts',
  '01.02.02': 'Input and output',
  '01.02.03': 'Logic',
  '01.02.04': 'Loops and functions',
  '01.02.05': 'Reliability',
  '01.03.01': 'Local history',
  '01.03.02': 'Inspecting changes',
  '01.03.03': 'Working with GitHub',
  '01.03.04': 'Recovery',
  '01.04.01': 'Branches',
  '01.04.02': 'Conflicts',
  '01.04.03': 'Collaboration',
  '01.04.04': 'GitLab Self-Managed',
};
export const engineering = curriculum.filter((c) => c.id.startsWith('01.'));
export const pythonCourses = curriculum.filter((c) => c.id.startsWith('02.'));
export const activeCourses = [...engineering, ...pythonCourses];
export const courseNames: Record<string, string> = {
  '02.01': 'Python',
  '02.02': 'Collections',
  '02.03': 'Functions',
  '02.04': 'Files',
  '02.05': 'OOP',
  '02.06': 'Tests',
  '02.07': 'Asyncio',
  '01.01': 'Linux',
  '01.02': 'Bash',
  '01.03': 'Git & GitHub',
  '01.04': 'PR & GitLab',
};
const ru: Record<string, string> = {
  '02.01': 'Основы Python',
  '02.02': 'Коллекции',
  '02.03': 'Функции',
  '02.04': 'Файлы',
  '02.05': 'ООП',
  '02.06': 'Тесты',
  '02.07': 'Асинхронность',
};
export const courseLabel = (id: string): Pair => [ru[id] ?? courseNames[id], courseNames[id]];
export const groups = [
  { unit, en: 'First launch', entries: lessons },
  { unit: navigation, en: 'Navigation', entries: navigationLessons },
  ...engineering.flatMap((c) =>
    c.units
      .filter((u) => workshops[u.id])
      .map((unit) => ({ unit, en: unitTitles[unit.id], entries: workshops[unit.id] })),
  ),
  ...pythonCourses.flatMap((c) =>
    c.units.map((unit) => ({ unit, en: pythonUnits[unit.id], entries: pythonLessons(unit.id) })),
  ),
];
export const available = groups.flatMap((group) =>
  group.entries.map((entry, index) => ({
    group,
    entry,
    index,
    id: group.unit.id + '.' + String(index + 1).padStart(2, '0'),
  })),
);
export const ids = available.map((x) => x.id);
export const route = (i: number) => '#lesson/' + ids[i];
export const title = (i: number): Pair => [
  available[i].group.unit.lessons[available[i].index],
  available[i].entry.title,
];
