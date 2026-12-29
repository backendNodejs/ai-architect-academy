export type Status = 'not_started' | 'in_progress' | 'completed';
export type Day = {
  minutes: number;
  lessons: string[];
  exercises: string[];
  projects: string[];
  capstone: boolean;
  quizAttempts: { id: string; scorePercent: number }[];
};
export type Journal = {
  $schema: string;
  version: 1;
  course: 'ai-engineer-2027';
  timeZone: string;
  modules: Record<string, Status>;
  projects: Record<string, Status>;
  capstone: Status;
  days: Record<string, Day>;
  sharing: { calendar: boolean; quizScores: boolean; projectIds: string[]; capstone: boolean };
};
export const initial = (): Journal => ({
  $schema: './progress.schema.json',
  version: 1,
  course: 'ai-engineer-2027',
  timeZone: 'Europe/Volgograd',
  modules: {},
  projects: {},
  capstone: 'not_started',
  days: {},
  sharing: { calendar: false, quizScores: false, projectIds: [], capstone: false },
});
export const emptyDay = (): Day => ({
  minutes: 0,
  lessons: [],
  exercises: [],
  projects: [],
  capstone: false,
  quizAttempts: [],
});
export const pad = (n: number) => String(n).padStart(2, '0');
export const iso = (date: Date) => date.toISOString().slice(0, 10);
export const here = (zone: string) =>
  new Intl.DateTimeFormat('sv-SE', {
    timeZone: zone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
export function dates(year: number) {
  const first = new Date(Date.UTC(year, 0, 1));
  const result: string[] = [];
  while (first.getUTCFullYear() === year) {
    result.push(iso(first));
    first.setUTCDate(first.getUTCDate() + 1);
  }
  return result;
}
export function activityLevel(minutes: number) {
  return [1, 30, 60, 120].filter((bound) => minutes >= bound).length;
}
export function streak(days: Journal['days'], end: string) {
  const cursor = new Date(end);
  let length = 0;
  while (days[iso(cursor)]?.minutes > 0) {
    length++;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  return length;
}
export type Action =
  | { type: 'lesson'; id: string; score: 0 | 100 }
  | { type: 'quiz'; id: string; score: number }
  | { type: 'time'; minutes: number; date: string; project?: string }
  | { type: 'modules' | 'projects' | 'capstone'; id: string; value: Status };
export function record(source: Journal, action: Action, today: string): Journal {
  const date = action.type === 'time' ? action.date : today;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date > today || iso(new Date(date)) !== date) throw Error('date');
  const state = structuredClone(source);
  const day = state.days[date] ?? emptyDay();
  const add = (list: string[], id: string) => {
    if (!list.includes(id)) list.push(id);
  };
  const project = (id: string) => {
    if (id === 'capstone') day.capstone = true;
    else add(day.projects, id);
  };
  switch (action.type) {
    case 'time':
      if (!Number.isInteger(action.minutes) || action.minutes <= 0 || day.minutes + action.minutes > 1440)
        throw Error('minutes');
      day.minutes += action.minutes;
      if (action.project) project(action.project);
      break;
    case 'lesson':
      day.quizAttempts.push({ id: action.id, scorePercent: action.score });
      if (action.score === 100) {
        add(day.lessons, action.id);
        add(day.exercises, action.id);
      }
      break;
    case 'quiz':
      day.quizAttempts.push({ id: action.id, scorePercent: action.score });
      if (!state.modules[action.id] || state.modules[action.id] === 'not_started')
        state.modules[action.id] = 'in_progress';
      break;
    case 'modules':
      state.modules[action.id] = action.value;
      if (action.value === 'completed') {
        add(day.lessons, action.id);
        add(day.exercises, action.id);
      }
      break;
    case 'projects':
      state.projects[action.id] = action.value;
      if (action.value !== 'not_started') project(action.id);
      break;
    case 'capstone':
      state.capstone = action.value;
      if (action.value !== 'not_started') project('capstone');
  }
  if (day.minutes || day.lessons.length || day.projects.length || day.quizAttempts.length || day.capstone)
    state.days[date] = day;
  return state;
}
export const completed = (entries: Record<string, Status>) =>
  Object.values(entries).filter((v) => v === 'completed').length;
export function download(name: string, text: string) {
  const link = document.createElement('a');
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
  link.href = url;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
