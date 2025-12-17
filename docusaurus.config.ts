import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: '人生必备手册',
  tagline: '从生存到价值实现的完整路径 - 系统化的人生操作系统',
  favicon: 'img/favicon.svg',

  future: {
    v4: true,
  },

  // 部署配置
  url: 'https://docs.manual.ninthfeast.com',
  baseUrl: '/',

  organizationName: 'lhqs',
  projectName: 'life-handbook',

  onBrokenLinks: 'throw',

  // 中文配置
  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  // SEO: Head 标签
  headTags: [
    // 作者信息
    {
      tagName: 'meta',
      attributes: {
        name: 'author',
        content: 'lhqs',
      },
    },
    // 关键词
    {
      tagName: 'meta',
      attributes: {
        name: 'keywords',
        content: '人生手册,生活指南,自我提升,健康管理,时间管理,职业发展,人际关系,心理健康,财务管理,人生规划,个人成长,生活智慧',
      },
    },
    // Apple Touch Icon
    {
      tagName: 'link',
      attributes: {
        rel: 'apple-touch-icon',
        href: '/img/apple-touch-icon.svg',
      },
    },
    // 网站验证 (可选，根据需要添加)
    // Google Search Console
    // {
    //   tagName: 'meta',
    //   attributes: {
    //     name: 'google-site-verification',
    //     content: 'your-verification-code',
    //   },
    // },
    // 结构化数据 - 网站
    {
      tagName: 'script',
      attributes: {
        type: 'application/ld+json',
      },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: '人生必备手册',
        description: '从生存到价值实现的完整路径，系统化的人生操作系统，助你在关键时刻做出更好的选择',
        url: 'https://docs.manual.ninthfeast.com',
        author: {
          '@type': 'Person',
          name: 'lhqs',
          email: 'lhqs1314@gmail.com',
        },
        publisher: {
          '@type': 'Person',
          name: 'lhqs',
        },
        inLanguage: 'zh-Hans',
        potentialAction: {
          '@type': 'SearchAction',
          target: 'https://docs.manual.ninthfeast.com/search?q={search_term_string}',
          'query-input': 'required name=search_term_string',
        },
      }),
    },
    // 结构化数据 - 知识库
    {
      tagName: 'script',
      attributes: {
        type: 'application/ld+json',
      },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Book',
        name: '人生必备手册',
        description: '涵盖基础生存、能力发展、关系经营、人生智慧、生活技能、意义价值、创造审美七大维度的人生指南',
        author: {
          '@type': 'Person',
          name: 'lhqs',
        },
        inLanguage: 'zh-Hans',
        genre: '自我提升',
        numberOfPages: 22,
        bookFormat: 'https://schema.org/EBook',
      }),
    },
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          showLastUpdateTime: true,
          breadcrumbs: true,
          // SEO: 文档元数据
          editUrl: undefined,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
        // SEO: Sitemap 配置
        sitemap: {
          lastmod: 'date',
          changefreq: 'weekly',
          priority: 0.5,
          ignorePatterns: ['/tags/**'],
          filename: 'sitemap.xml',
        },
        // SEO: Google Analytics (可选)
        // gtag: {
        //   trackingID: 'G-XXXXXXXXXX',
        //   anonymizeIP: true,
        // },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // SEO: 社交分享图片
    image: 'img/social-card.svg',

    // SEO: 元数据
    metadata: [
      { name: 'description', content: '人生必备手册 - 从生存到价值实现的完整路径。涵盖健康管理、时间管理、职业发展、人际关系、财务规划等七大维度，助你在关键时刻做出更好的选择。' },
      { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: '人生必备手册' },
      { property: 'og:locale', content: 'zh_CN' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:creator', content: '@lhqs' },
      // 移动端优化
      { name: 'format-detection', content: 'telephone=no' },
      { name: 'theme-color', content: '#059669' },
      { name: 'apple-mobile-web-app-capable', content: 'yes' },
      { name: 'apple-mobile-web-app-status-bar-style', content: 'default' },
    ],

    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },

    // SEO: 搜索功能 (提升用户体验和页面停留时间)
    algolia: undefined, // 可配置 Algolia DocSearch

    // 导航栏
    navbar: {
      title: '人生必备手册',
      hideOnScroll: true,
      logo: {
        alt: '人生必备手册 - 从生存到价值实现的完整路径',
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
        {
          title: '联系方式',
          items: [
            { label: '邮箱: lhqs1314@gmail.com', href: 'mailto:lhqs1314@gmail.com' },
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} 人生必备手册 | 作者: lhqs`,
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
