import sequence from '../data/sequence.json';
import courses from '../data/curriculum.json';
import type { Translate } from './course';

export { sequence, courses };
export const core = courses.filter((c) => !c.id.startsWith('F.'));
export const directions = [
  'Инженерное окружение',
  'Программирование на Python',
  'Базы данных и SQL',
  'Разработка приложений',
  'Математика для искусственного интеллекта',
  'Инженерия данных',
  'Машинное обучение',
  'Глубокое обучение',
  'Генеративный искусственный интеллект',
  'RAG и интеллектуальный поиск',
  'AI-агенты и автоматизация',
  'Качество и безопасность AI-систем',
  'MLOps, LLMOps и инфраструктура',
  'Факультативы',
].map((ru, i) => ({
  id: i === 13 ? 'F' : String(i + 1).padStart(2, '0'),
  ru,
  en: [
    'Development environment',
    'Python programming',
    'Databases and SQL',
    'Application development',
    'Math for AI',
    'Data engineering',
    'Machine learning',
    'Deep learning',
    'Generative AI',
    'RAG and intelligent search',
    'AI agents and automation',
    'AI quality and safety',
    'MLOps, LLMOps and infrastructure',
    'Electives',
  ][i],
}));
export const total = sequence.reduce((n, x) => n + x.hours, 0);
export const base = { days: 6, hours: 3, weeks: 48, pace: 100, start: '2027-01' };
export type Workload = typeof base;
export function parseWorkload(str: string | null): Workload {
  try {
    const { days, hours, weeks, pace, start } = JSON.parse(str ?? 'null');
    if (
      Number.isInteger(days) &&
      days >= 1 &&
      days <= 7 &&
      Number.isInteger(weeks) &&
      weeks >= 1 &&
      weeks <= 52 &&
      typeof hours === 'number' &&
      hours >= 0.5 &&
      hours <= 10 &&
      Number.isInteger(hours * 2) &&
      [80, 100, 120].includes(pace) &&
      typeof start === 'string' &&
      /^20(2[7-9]|3[0-6])-(0[1-9]|1[0-2])$/.test(start)
    )
      return { days, hours, weeks, pace, start };
  } catch {}
  return { ...base };
}
export function calc(w: Workload) {
  const weekly = w.days * w.hours,
    annual = weekly * w.weeks;
  const volume = (total * w.pace) / 100,
    months = (12 * volume) / annual;
  const [year, month] = w.start.split('-').map(Number);
  const lastMonth = (hours: number) =>
    new Date(Date.UTC(year, month - 2 + Math.ceil((hours * w.pace * 12) / (100 * annual)), 1));
  let n = 0,
    p = 0,
    sum = 0;
  const schedule = sequence.map((x) => {
    sum += x.hours;
    const within = sum * w.pace <= annual * 100;
    if (within && x.id.includes('.')) n++;
    if (within && x.id.startsWith('P')) p++;
    return { ...x, within, finish: lastMonth(sum), left: Math.max(0, (sum * w.pace) / 100 - annual) };
  });
  return {
    weekly,
    annual,
    months,
    volume,
    finish: lastMonth(total),
    n,
    p,
    schedule,
    next: schedule.find((x) => !x.within),
  };
}
export function routeFor(key: string) {
  return key === '14'
    ? '#project/capstone'
    : key.startsWith('P')
      ? '#project/' + key.slice(1)
      : '#outline/' + key;
}
export function format(t: Translate) {
  const lang = t('ru-RU', 'en-US');
  const date = new Intl.DateTimeFormat(lang, { month: 'long', year: 'numeric', timeZone: 'UTC' });
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 1 });
  return { date: date.format, num: number.format };
}
export const sampleIds: Record<string, string> = {
  '01.02': '01',
  '02.07': '03',
  '06.03': '12',
  '10.05': '23',
};
