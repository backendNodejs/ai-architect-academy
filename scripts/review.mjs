import { build } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const art = 'data:image/svg+xml;base64,' + readFileSync('static/terminal.svg').toString('base64');
const orion = 'data:image/jpeg;base64,' + readFileSync('static/orion.jpg').toString('base64');
const guideShots = Object.fromEntries(
  [
    'quota',
    'stop',
    'clone',
    'issues',
    'pr',
    'review',
    'interpreter',
    'run',
    'breakpoint',
    'debug',
    'terminal',
  ].map((kind) => [
    kind,
    'data:image/png;base64,' +
      readFileSync(
        (['quota', 'stop'].includes(kind) ? 'static/codespaces-' : 'static/guide-') + kind + '.png',
      ).toString('base64'),
  ]),
);
const { outputFiles } = await build({
  stdin: {
    contents: `import {createRoot} from 'react-dom/client';
    import Portal from './src/components/Portal';
    createRoot(document.getElementById('portal')).render(<Portal personal art="${art}" orion="${orion}"/>);`,
    resolveDir: process.cwd(),
    loader: 'tsx',
  },
  jsx: 'automatic',
  bundle: true,
  write: false,
  minify: true,
  legalComments: 'inline',
  define: { __GUIDE_SHOTS__: JSON.stringify(guideShots), 'process.env.NODE_ENV': '"production"' },
});
const notices = ['react', 'react-dom', 'scheduler', 'lucide-react']
  .map((p) => readFileSync('node_modules/' + p + '/LICENSE', 'utf8'))
  .join('\n');
const css = readFileSync('src/styles/academy.css', 'utf8');
const js = outputFiles[0].text.replaceAll(/<\/script/gi, '<\\/script');
mkdirSync('dist', { recursive: true });
writeFileSync(
  'dist/Academy-Preview.html',
  `<!doctype html><html lang="ru"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>AI Solutions Architect Academy · AI Engineer 2027</title><style>body{margin:0}${css}</style></head><body><div id="portal"></div><noscript>Для просмотра включите JavaScript в браузере.</noscript><script>/*! ${notices} */
${js}</script></body></html>`,
);
