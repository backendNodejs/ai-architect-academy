import { GuideShot } from './GuideShot';
import React, { useState } from 'react';
import type { Pair, Translate } from '../lib/course';

type Guide = { t: Translate; pair: (text: Pair) => React.ReactNode };
const docs = 'https://docs.github.com/en/';
const spaces = 'https://github.com/codespaces';
const plans = { Free: [120, 15], Pro: [180, 20] } as const;
const devConfig = JSON.stringify(
  {
    name: 'Ubuntu · Linux practice',
    image: 'mcr.microsoft.com/devcontainers/base:ubuntu26.04',
    customizations: { vscode: { settings: { 'terminal.integrated.defaultProfile.linux': 'bash' } } },
  },
  null,
  2,
);

function Link({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a className="link" href={href} target="_blank" rel="noreferrer">
      {children} ↗
    </a>
  );
}
function Snippet({ children }: { children: string }) {
  return (
    <div className="launchCode">
      <pre>
        <code>{children}</code>
      </pre>
    </div>
  );
}

export function quotaLeft(plan: keyof typeof plans, hours: string, storage: string, cores: number) {
  const parse = (v: string) => (/^\d+([.,]\d+)?$/.test(v.trim()) ? Number(v.trim().replace(',', '.')) : NaN);
  const used = parse(hours),
    stored = parse(storage);
  if (!Number.isFinite(used) || !Number.isFinite(stored)) return null;
  const [maxHours, maxStorage] = plans[plan];
  const remaining = Math.max(0, maxHours - used);
  return {
    minutes: Math.floor((remaining * 60) / cores + 1e-8),
    storageFull: stored >= maxStorage,
    computeFull: used >= maxHours,
  };
}

function Calculator({ t }: Guide) {
  const [plan, setPlan] = useState<keyof typeof plans>('Free');
  const [cores, setCores] = useState(2);
  const [hours, setHours] = useState(''),
    [storage, setStorage] = useState('');
  const result = quotaLeft(plan, hours, storage, cores);
  return (
    <details className="quotaCalc">
      <summary>{t('Рассчитать остаток на одно занятие', 'Estimate remaining time for a session')}</summary>
      <p>
        {t(
          'Введите использованные значения из GitHub. Калькулятор работает локально без подключения к аккаунту.',
          'Enter the amounts already used from GitHub. The calculator runs locally without account access.',
        )}
      </p>
      <div className="quotaGrid">
        <label>
          {t('Личный тариф', 'Personal plan')}
          <select value={plan} onChange={(e) => setPlan(e.target.value === 'Pro' ? 'Pro' : 'Free')}>
            <option>Free</option>
            <option>Pro</option>
          </select>
        </label>
        <label>
          {t('Число ядер', 'Cores')}
          <select value={cores} onChange={(e) => setCores(Number(e.target.value))}>
            {[2, 4, 8, 16, 32].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
        <label>
          {t('Ядро-часы', 'Core hours')} · {t('из', 'of')} {plans[plan][0]}
          <input
            inputMode="decimal"
            placeholder="84"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
          />
        </label>
        <label>
          {t('ГБ·мес.', 'GB-months')} · {t('из', 'of')} {plans[plan][1]}
          <input
            inputMode="decimal"
            placeholder="6"
            value={storage}
            onChange={(e) => setStorage(e.target.value)}
          />
        </label>
      </div>
      <output aria-live="polite">
        {!result ? (
          t('Заполните оба поля числами от нуля.', 'Enter a nonnegative number in each field.')
        ) : result.computeFull || result.storageFull ? (
          t(
            'Исчерпана квота на вычисления или хранение. Для бесплатной практики пока используйте тренажёр или локальный Bash.',
            'Compute or storage quota exhausted. Use the simulator or a local Bash session for free practice.',
          )
        ) : (
          <>
            {t('По вычислениям осталось около ', 'Remaining compute allows about ')}
            {Math.floor(result.minutes / 60)}
            {t(' ч ', ' h ')}
            {result.minutes % 60}
            {t(' мин.', ' min.')} {t('На 3 часа нужно', 'Three hours require')} {3 * cores}{' '}
            {t('ядро-часов.', 'core hours.')}{' '}
            {result.minutes < 180
              ? t('На полное занятие не хватит.', 'Insufficient for a full session.')
              : t(
                  'Учитывайте расход хранилища и задержку обновления данных.',
                  'Allow for storage use and reporting delays.',
                )}
          </>
        )}
      </output>
    </details>
  );
}

export function BeforeLaunch({ t, pair }: Guide) {
  return (
    <>
      <h2>{t('1. Проверьте квоту до запуска', '1. Check your quota before starting')}</h2>
      <Link href="https://github.com/settings/billing">
        {t('Открыть личный раздел Billing & licensing', 'Open personal billing settings')}
      </Link>
      <p>
        {pair([
          'Войдите в личный аккаунт GitHub. На странице обзора выберите Codespaces за текущий расчётный период. Если сводки нет, откройте Usage или Metered usage, выберите продукт Codespaces и текущий период. Уточните, что расходы относятся к вашему аккаунту.',
          'Sign in to your personal GitHub account. On the billing overview, select Codespaces for this billing cycle. If there is no summary, open Usage or Metered usage and filter by Codespaces and the current period. Check that usage is billed to you.',
        ])}
      </p>
      <div className="launchGoal stack">
        <div>
          <b>Usage hours</b>
          {pair([
            'Использованные ядро-часы. Один час работы на двух ядрах расходует два ядро-часа.',
            'Core hours already used. One hour on two cores consumes two core hours.',
          ])}
        </div>
        <div>
          <b>Storage</b>
          {pair([
            'Накопленный расход хранилища в ГБ·месяцах. Он зависит от объёма данных и времени хранения. Это отдельный лимит.',
            'Accumulated storage use in GB-months depends on both size and time. It has a separate limit.',
          ])}
        </div>
      </div>
      <p>
        {pair([
          'На личном GitHub Free включено 120 ядро-часов и 15 ГБ·месяцев за расчётный месяц. Пример для двух ядер при расходе 84 из 120 и 6 из 15. По вычислениям остаётся (120 − 84) ÷ 2 = 18 часов. На три часа практики уйдёт 6 ядро-часов.',
          'Personal GitHub Free includes 120 core hours and 15 GB-months per billing month. Suppose you have used 84 of 120 and 6 of 15. With two cores, (120 − 84) ÷ 2 = 18 hours of compute remain. Three hours of practice cost six core hours.',
        ])}
      </p>
      <GuideShot t={t} kind="quota" />
      <Calculator t={t} pair={pair} />
      <p>
        {pair([
          'Сверьте дату обновления квот и оба остатка. Данные могут запаздывать. Если хотя бы один лимит исчерпан или непонятно, кто платит, отложите запуск. При разрешённых расходах сверх квоты возможна оплата. Можно продолжить в тренажёре или локально.',
          'Check both balances and the reset date. Reports can lag. If either quota is exhausted or the payer is unclear, postpone starting. Extra usage may incur charges if spending is enabled. Continue in the simulator or locally.',
        ])}
      </p>
      <h2>{t('2. Откройте одну учебную среду', '2. Open one practice environment')}</h2>
      <Link href={spaces}>GitHub Codespaces</Link>
      <p>
        {pair([
          'Для продолжения нажмите имя остановленной учебной среды. При первом запуске выберите Explore quick start templates → See all → Blank → Use this template. Если предложен выбор, для Bash достаточно двух ядер. Расход начинается уже при создании среды.',
          'To resume, click the name of your stopped practice codespace. For the first session choose Explore quick start templates → See all → Blank → Use this template. If offered a choice, two cores suffice for Bash. Compute usage begins at creation.',
        ])}
      </p>
      <GuideShot t={t} kind="templates" />
      <h3>{t('Найдите редактор и терминал', 'Locate the editor and terminal')}</h3>
      <ol className="steps">
        <li>
          {pair([
            'Дождитесь открытия VS Code в браузере. Если видите список сред, у нужной откройте … → Open in Browser (Открыть в браузере). Окно редактора связано с удалённой машиной Linux.',
            'Wait for VS Code in your browser. From the codespace list use … → Open in Browser. The editor connects to the remote Linux machine.',
          ])}
        </li>
        <li>
          {pair([
            'Откройте View → Explorer (Вид → Проводник). В браузере меню может быть под значком ☰ слева вверху. Над деревом файлов найдите имя открытой папки, например CODESPACES-BLANK. Это рабочая папка редактора.',
            'Open View → Explorer. Look under ☰ at the top left if the menu is collapsed. Find the folder name above the file tree, for example CODESPACES-BLANK. That is the folder open in the editor.',
          ])}
        </li>
        <li>
          {pair([
            'Выберите Terminal → New Terminal (Терминал → Создать терминал). Внизу откроется панель Terminal. Если справа не bash, откройте стрелку у + и выберите Bash.',
            'Select Terminal → New Terminal. Look for Terminal at the bottom. If the shell is not bash, choose Bash using the arrow by +.',
          ])}
        </li>
        <li>
          {pair([
            'Щёлкните в панели после знака $. Наберите pwd и нажмите Enter. Увидите путь текущей папки терминала, например /workspaces/codespaces-blank. При смене папки в терминале Проводник может остаться на прежнем месте.',
            'Click after $ in the terminal. Type pwd and press Enter. It prints the terminal folder, for example /workspaces/codespaces-blank. Changing folders in the terminal can leave Explorer at its original location.',
          ])}
        </li>
      </ol>
      <GuideShot t={t} kind="terminal" />
      <p>
        {pair([
          'В следующем примере наберите всю строку в этой панели и нажмите Enter. Если вы выбрали только тренажёр, переходите к заданию «Попробуйте сами».',
          'Type the next example as a whole in this panel and press Enter. If using the simulator only, go to Try it yourself.',
        ])}
      </p>
    </>
  );
}

export function AfterLaunch({ t, pair }: Guide) {
  return (
    <>
      <h2>{t('3. Определите дистрибутив', '3. Identify the distribution')}</h2>
      <p>
        {pair([
          'В терминале VS Code выполните по одной строке. Первая покажет имя ядра. Во второй найдите ID и VERSION_ID.',
          'In the VS Code terminal run one line at a time. The first reports the kernel name. Look for ID and VERSION_ID in the second result.',
        ])}
      </p>
      <Snippet>{'uname -s\ncat /etc/os-release'}</Snippet>
      <p>
        {pair([
          'Если видите Linux и ID=ubuntu, вы уже работаете в Ubuntu. VERSION_ID показывает версию. Для начальных команд подойдёт и другой дистрибутив Linux.',
          'If you see Linux and ID=ubuntu, you are already using Ubuntu. VERSION_ID identifies the release. Another Linux distribution also works for the basic commands.',
        ])}
      </p>
      <details className="ubuntuLab">
        <summary>
          {t(
            'Практика по выбору · настроить Ubuntu 26.04 LTS и Bash',
            'Optional lab · set up Ubuntu 26.04 LTS and Bash',
          )}
        </summary>
        <p>
          {pair([
            'В Codespaces ОС сервера обслуживает GitHub. Вы выбираете образ контейнера — готовое окружение с файлами Ubuntu и программами. Настроим версию Ubuntu и оболочку новых терминалов. Установочный диск не нужен.',
            'GitHub manages the server OS. You choose a container image, a prebuilt environment with Ubuntu files and programs. Set the Ubuntu release and default shell for new terminals. No installer is needed.',
          ])}
        </p>
        <p>
          {pair([
            'Используйте только пустую учебную среду Blank. Если видите существующую конфигурацию проекта, сохраните её без изменений. У собственного образа есть два последствия. Он учитывается в квоте хранения и может не содержать инструментов стандартной среды.',
            'Use only an empty Blank practice environment. Leave existing project configurations untouched. A custom image counts toward storage and can lack tools bundled in the default environment.',
          ])}
        </p>
        <p>
          {pair([
            '1. В проводнике VS Code откройте корневую папку проекта. Создайте внутри неё папку .devcontainer, а в ней файл devcontainer.json. Вставьте в файл этот текст и сохраните.',
            '1. In VS Code Explorer, open the project root. Add a folder named .devcontainer and create devcontainer.json inside it. Paste the following text into the file and save.',
          ])}
        </p>
        <Snippet>{devConfig}</Snippet>
        <p>
          {pair([
            '2. Поле image выбирает Ubuntu, а настройка terminal.integrated.defaultProfile.linux задаёт Bash. При пересборке содержимое /workspaces сохраняется. Изменения за его пределами могут исчезнуть. Сохраните ценные файлы отдельно.',
            '2. The image field selects Ubuntu. The terminal.integrated.defaultProfile.linux setting selects Bash. A rebuild preserves /workspaces but can discard changes elsewhere. Back up important files separately.',
          ])}
        </p>
        <p>
          {pair([
            '3. Откройте палитру команд VS Code через меню View → Command Palette. Выберите Codespaces: Rebuild Container. После пересборки откройте новый терминал и повторите проверку.',
            '3. Choose View → Command Palette in VS Code. Select Codespaces: Rebuild Container. After the rebuild, open a new terminal and run the checks again.',
          ])}
        </p>
        <Snippet>{'cat /etc/os-release\necho "$BASH_VERSION"'}</Snippet>
        <p>
          {pair([
            'Ожидайте ID=ubuntu, VERSION_ID="26.04" и непустую версию Bash. Если результат другой, проверьте путь .devcontainer/devcontainer.json, имя образа и журнал сборки. Чтобы вернуться к стандартной среде, переименуйте только созданный вами файл в devcontainer.json.bak и повторите пересборку.',
            'Expect ID=ubuntu, VERSION_ID="26.04" and a nonempty Bash version. If they differ, check .devcontainer/devcontainer.json, the image name and the build log. To restore the default environment, rename only the file you created to devcontainer.json.bak and rebuild again.',
          ])}
        </p>
        <div className="flex wrap">
          <Link href="https://github.com/devcontainers/images/blob/main/src/base-ubuntu/README.md">
            {t('Образы Ubuntu', 'Ubuntu images')}
          </Link>
          <Link href={docs + 'codespaces/developing-in-a-codespace/rebuilding-the-container-in-a-codespace'}>
            {t('Пересборка', 'Rebuilding')}
          </Link>
        </div>
      </details>
      <h2>{t('4. Завершите занятие', '4. Finish your session')}</h2>
      <p>
        {pair([
          'Сохраните файлы в VS Code. Откройте список сред, нажмите … справа от своей среды и выберите Stop codespace. Дождитесь статуса остановки. Закрывать терминал отдельно не требуется. Закрытие терминала или вкладки само по себе оставляет среду работающей до тайм-аута.',
          'Save your files in VS Code. Open your codespaces list, select … beside your environment and choose Stop codespace. Wait for it to stop. You do not need to close the terminal separately. Closing the terminal or tab alone leaves the environment running until it times out.',
        ])}
      </p>
      <GuideShot t={t} kind="stop" />
      <Link href={spaces}>
        {t('Перейти к списку сред для остановки', 'Open your codespaces list to stop the session')}
      </Link>
      <p>
        {pair([
          'После Stop вычисления прекращаются, файлы остаются, хранение продолжает расходовать квоту. На следующем занятии нажмите имя той же среды.',
          'After Stop, compute usage ends, files remain and storage continues to count. Next time, click the same codespace name.',
        ])}
      </p>
      <details>
        <summary>{t('Когда можно удалить среду?', 'When should I delete a codespace?')}</summary>
        <p>
          {pair([
            'Выбирайте Delete только для ненужной среды. Сначала скачайте нужные файлы или отправьте изменения в свой репозиторий и проверьте копию на GitHub. Удаление необратимо и не возвращает уже потраченную квоту. По умолчанию остановленная среда удаляется после 30 дней бездействия. Проверьте свой срок хранения.',
            'Use Delete only for a workspace you no longer need. First download your files or push your work and verify the copy on GitHub. Deletion is irreversible and cannot refund past usage. By default an inactive stopped workspace is deleted after 30 days. Check your retention setting.',
          ])}
        </p>
      </details>
      <div className="flex wrap">
        <Link href={docs + 'codespaces/troubleshooting/troubleshooting-included-usage'}>
          {t('Квота', 'Quota')}
        </Link>
        <Link href={docs + 'billing/concepts/product-billing/github-codespaces'}>
          {t('Тарифы', 'Billing')}
        </Link>
        <Link href={docs + 'codespaces/about-codespaces/understanding-the-codespace-lifecycle'}>
          {t('Остановка и удаление', 'Stopping and deleting')}
        </Link>
        <Link href="https://code.visualstudio.com/docs/terminal/basics">
          {t('Терминал VS Code', 'VS Code terminal')}
        </Link>
      </div>
    </>
  );
}
