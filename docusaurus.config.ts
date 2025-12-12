import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: '人生必备手册',
  tagline: '从生存到价值实现的完整路径',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  // GitHub Pages 部署配置（需要根据实际仓库修改）
  url: 'https://your-username.github.io',
  baseUrl: '/life-handbook/',

  organizationName: 'your-username',
  projectName: 'life-handbook',

  onBrokenLinks: 'throw',

  // 中文配置
  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          showLastUpdateTime: true,
          breadcrumbs: true,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/social-card.png',

    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },

    // 导航栏
    navbar: {
      title: '人生必备手册',
      hideOnScroll: true,
      logo: {
        alt: '人生必备手册',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: '全部手册',
        },
        {
          type: 'dropdown',
          label: '快速导航',
          position: 'left',
          items: [
            { label: '基础生存', to: '/docs/basics' },
            { label: '能力发展', to: '/docs/development' },
            { label: '关系经营', to: '/docs/relationships' },
            { label: '人生智慧', to: '/docs/wisdom' },
            { label: '生活技能', to: '/docs/life-skills' },
            { label: '意义价值', to: '/docs/meaning' },
            { label: '创造审美', to: '/docs/creativity' },
          ],
        },
      ],
    },

    // 页脚
    footer: {
      style: 'light',
      links: [
        {
          title: '核心手册',
          items: [
            { label: '健康管理', to: '/docs/basics/health' },
            { label: '时间管理', to: '/docs/development/time-management' },
            { label: '人生规划', to: '/docs/wisdom/life-planning' },
          ],
        },
        {
          title: '推荐阅读',
          items: [
            { label: '总览', to: '/docs/intro' },
            { label: '自我认知', to: '/docs/meaning/self-awareness' },
            { label: '决策思维', to: '/docs/wisdom/decision-making' },
          ],
        },
        {
          title: '能力提升',
          items: [
            { label: '学习成长', to: '/docs/development/learning' },
            { label: '职业发展', to: '/docs/development/career' },
            { label: '财务管理', to: '/docs/development/finance' },
          ],
        },
      ],
      copyright: `版权所有 ${new Date().getFullYear()} 人生必备手册。使用 Docusaurus 构建。`,
    },

    // 代码高亮
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },

    // 目录配置
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 4,
    },

    // 侧边栏配置
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: true,
      },
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
