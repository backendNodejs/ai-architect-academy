import type { Config } from '@docusaurus/types';

const config: Config = {
  title: 'AI Solutions Architect Academy',
  tagline: 'From fundamentals to Enterprise AI Architecture',
  url: 'https://backendnodejs.github.io',
  baseUrl: '/ai-architect-academy/',
  trailingSlash: true,
  onBrokenLinks: 'throw',
  i18n: { defaultLocale: 'ru', locales: ['ru'] },
  themes: ['@docusaurus/theme-classic'],
  plugins: ['@docusaurus/plugin-content-pages'],
  themeConfig: { navbar: { items: [] }, colorMode: { disableSwitch: true } },
};
export default config;
