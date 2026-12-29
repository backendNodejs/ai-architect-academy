import { unit, lessons } from './firstLaunch';
import { navigation, navigationLessons } from './navigation';
import type { Pair } from '../lib/course';

export const groups = [
  { unit, en: 'First launch', entries: lessons },
  { unit: navigation, en: 'Navigation', entries: navigationLessons },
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
