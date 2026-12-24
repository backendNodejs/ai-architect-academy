import modules from '../data/modules.json';
import projects from '../data/projects.json';
export { modules, projects };
export type Item = (typeof modules)[number];
export type Pair = [string, string];
export type Mode = 'ru' | 'en' | 'both';
export type Translate = (ru: string, en: string) => string;
export const stages: Pair[] = [
  ['Разработка', 'Software development'],
  ['Математика и данные', 'Math and data'],
  ['Машинное обучение', 'Machine learning'],
  ['Нейронные сети', 'Neural networks'],
  ['Генеративный ИИ и RAG', 'Generative AI and RAG'],
  ['Агенты, качество и безопасность', 'Agents, evaluation and safety'],
  ['Развёртывание и эксплуатация', 'Deployment and operations'],
  ['Дипломный проект', 'Capstone project'],
];
export const limits = [0, 8, 12, 16, 20, 25, 31, 34, 34];
export const projectStages = [0, 0, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6];
export const stageFor = (id: string) => limits.findIndex((n) => n >= Number(id)) - 1;
export const capstone: Item = {
  id: 'capstone',
  title: stages[7],
  task: [
    'Выберите одну из трёх задач вне 1С и прежних рабочих проектов. До разработки зафиксируйте метрики успеха и базовый метод. Подготовьте данные, сервис и интерфейс. Сравните с базовым методом на независимой выборке, покажите ограничения и воспроизводимый запуск из README.',
    'Pick one topic outside 1C and previous work projects. Set a baseline and metrics before you start. Build a dataset, service and interface. Evaluate on held-out examples, explain limitations and document a reproducible launch.',
  ],
  refs: [],
};
export const topics: Pair[] = [
  [
    'Диагностика сбоев интернет-магазина по журналам и метрикам',
    'Diagnose e-commerce incidents from logs and metrics',
  ],
  ['Поиск по научным статьям с проверкой цитат', 'Search scientific articles and verify citations'],
  ['Прогноз задержек международных поставок', 'Predict international shipment delays'],
];
export const environments = [
  {
    name: 'GitHub Codespaces',
    url: 'https://github.com/codespaces',
    description: [
      'Linux, Bash, Python, SQL, TypeScript. После практики сохраните изменения и остановите среду.',
      'Linux, Bash, Python, SQL, TypeScript. Save your changes and stop the workspace after practice.',
    ],
    fallback: ['Локально — терминал Bash и VS Code.', 'Locally — Bash and VS Code.'],
  },
  {
    name: 'Google Colab',
    url: 'https://colab.research.google.com/',
    description: [
      'Машинное обучение и нейросети в блокнотах. Доступность GPU зависит от квоты.',
      'Machine learning and neural networks in notebooks. GPU availability varies.',
    ],
    fallback: [
      'Локально — Jupyter и небольшой набор данных на CPU.',
      'Locally — Jupyter and a small dataset on CPU.',
    ],
  },
  {
    name: 'Hugging Face Spaces',
    url: 'https://huggingface.co/spaces',
    description: [
      'Покажите приложение на открытых или вымышленных данных. Не размещайте личную информацию.',
      'Show your application using open or fictional data. Keep private data out.',
    ],
    fallback: ['Локально — запустите демоверсию через Gradio.', 'Locally — run a Gradio demo.'],
  },
];
