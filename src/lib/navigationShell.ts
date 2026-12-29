import { academy, home } from '../data/navigation';
const data = academy + '/data',
  models = academy + '/models',
  notes = academy + '/My Notes';
const directories = new Map<string, string[]>([
  ['/', ['etc', 'home', 'usr']],
  ['/home', ['student']],
  [home, ['academy']],
  [academy, ['.env.example', 'My Notes', 'data', 'models']],
  [data, ['report.txt', 'train.csv']],
  [models, ['report.txt']],
  [notes, ['plan.txt']],
  ['/usr', ['bin']],
  ['/usr/bin', ['ls', 'pwd']],
  ['/etc', ['os-release']],
]);

// Only a model of the lesson's directory tree. No system shell or filesystem access.
type Op = 'cd' | 'ls' | 'pwd';
type Event = { cmd: Op; from: string; to: string; path: string; all: boolean; output: string };
type Result = { error: string } | Event;
const child = (p: string, s: string) => (p === '/' ? '/' + s : p + '/' + s);
function words(line: string) {
  const tokens: string[] = [];
  let part = '',
    quote = '',
    active = false,
    escaped = false;
  for (const c of line.trim()) {
    if (escaped) {
      part += c;
      escaped = false;
    } else if (c === '\\' && quote !== "'") {
      escaped = true;
      active = true;
    } else if (quote) {
      if (c === quote) quote = '';
      else part += c;
    } else if (c === '"' || c === "'") {
      quote = c;
      active = true;
    } else if (/\s/.test(c)) {
      if (active) tokens.push(part);
      part = '';
      active = false;
    } else {
      part += c;
      active = true;
    }
  }
  if (active) tokens.push(part);
  return quote || escaped ? null : tokens;
}
export function runLine(from: string, line: string): Result {
  const args = words(line);
  if (!args) return { error: 'quote' };
  const cmd = args.shift();
  if (cmd !== 'cd' && cmd !== 'ls' && cmd !== 'pwd') return { error: 'command' };
  const all = cmd === 'ls' && args[0] === '-a';
  if (all) args.shift();
  if (args.length > 1 || (cmd === 'pwd' && args.length)) return { error: 'arguments' };
  const path = args[0] ?? (cmd === 'cd' ? '~' : '.');
  if (!path) return { error: 'missing' };
  const expanded =
    /^~(\/|$)/.test(path) && !line.includes('"~') && !line.includes("'~") ? home + path.slice(1) : path;
  let to = expanded.startsWith('/') ? '/' : from;
  for (const name of expanded.split('/')) {
    if (!name || name === '.') continue;
    if (name === '..') {
      to = to.slice(0, to.lastIndexOf('/')) || '/';
      continue;
    }
    if (!directories.get(to)?.includes(name)) return { error: 'missing' };
    to = child(to, name);
    if (!directories.has(to)) return { error: 'file' };
  }
  const entries = directories.get(to)!;
  return {
    cmd,
    from,
    to,
    path,
    all,
    output:
      cmd === 'cd'
        ? ''
        : cmd === 'pwd'
          ? from
          : (all ? ['.', '..', ...entries] : entries.filter((s) => !s.startsWith('.'))).join('  '),
  };
}
export function completion(cwd: string, line: string) {
  const m = /^((?:ls|cd)\s+)([\w.-]+)$/.exec(line);
  if (!m) return null;
  const matches = directories.get(cwd)?.filter((s) => s.startsWith(m[2]));
  if (!matches || matches.length !== 1) return null;
  const name = matches[0];
  return m[1] + name.replace(/ /g, '\\ ') + (directories.has(child(cwd, name)) ? '/' : '');
}
type Move = Event & { completed: boolean; recalled: boolean };
type Step = { ru: string; en: string; match: (e: Move) => boolean };
const step = (ru: string, en: string, match: Step['match']): Step => ({ ru, en, match });
const cd = (target: string) => (e: Move) => e.cmd === 'cd' && e.to === target;
const pwd = (target: string) =>
  step('Проверьте адрес через pwd', 'Verify the path using pwd', (e) => e.cmd === 'pwd' && e.to === target);
export const steps: Step[][] = [
  [
    step('Посмотрите корень', 'List the root', (e) => e.cmd === 'ls' && e.to === '/'),
    step('Перейдите домой', 'Go home', cd(home)),
  ],
  [pwd(academy)],
  [
    step('Обычный список', 'Normal listing', (e) => e.cmd === 'ls' && e.to === academy && !e.all),
    step(
      'Покажите скрытые имена',
      'Include hidden entries',
      (e) => e.cmd === 'ls' && e.to === academy && e.all,
    ),
  ],
  [
    step('Войдите в data', 'Enter data', cd(data)),
    pwd(data),
    step(
      'Поднимитесь через ..',
      'Go up via ..',
      (e) => e.from === data && cd(academy)(e) && e.path.split('/').includes('..'),
    ),
    pwd(academy),
  ],
  [
    step(
      'В models по относительному пути',
      'Enter models via a relative path',
      (e) => e.from === data && cd(models)(e) && !e.path.startsWith('/') && !e.path.startsWith('~'),
    ),
    step('Вернитесь в data', 'Return to data', cd(data)),
    step(
      'В models по абсолютному пути',
      'Enter models via an absolute path',
      (e) => e.from === data && cd(models)(e) && e.path.startsWith('/'),
    ),
    pwd(models),
  ],
  [step('Войдите в My Notes', 'Enter My Notes', cd(notes)), pwd(notes)],
  [
    step(
      'Дополните имя кнопкой Tab и выполните команду',
      'Complete with the Tab button and run',
      (e) => e.cmd === 'ls' && e.to === data && e.completed,
    ),
    step(
      'Повторите через историю',
      'Repeat from history',
      (e) => e.cmd === 'ls' && e.to === data && e.recalled,
    ),
  ],
];
