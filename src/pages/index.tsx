import React from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import styles from './index.module.css';

// 七大维度数据
const dimensions = [
  {
    icon: '🛡️',
    title: '基础生存',
    subtitle: 'Be',
    description: '健康、安全、心理',
    link: '/docs/basics',
    color: '#059669',
  },
  {
    icon: '📈',
    title: '能力发展',
    subtitle: 'How',
    description: '学习、职业、财务、时间',
    link: '/docs/development',
    color: '#0891b2',
  },
  {
    icon: '💑',
    title: '关系经营',
    subtitle: 'Who',
    description: '亲密、社交、子女教育',
    link: '/docs/relationships',
    color: '#7c3aed',
  },
  {
    icon: '🧠',
    title: '人生智慧',
    subtitle: 'Think',
    description: '决策、规划、危机应对',
    link: '/docs/wisdom',
    color: '#c026d3',
  },
  {
    icon: '🏠',
    title: '生活技能',
    subtitle: 'Do',
    description: '数字生活、日常技能',
    link: '/docs/life-skills',
    color: '#ea580c',
  },
  {
    icon: '🌟',
    title: '意义价值',
    subtitle: 'Why',
    description: '自我认知、价值实现、精神修养',
    link: '/docs/meaning',
    color: '#ca8a04',
  },
  {
    icon: '🎨',
    title: '创造审美',
    subtitle: 'Create',
    description: '创造力、审美、批判思维',
    link: '/docs/creativity',
    color: '#dc2626',
  },
];

function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <h1 className={styles.heroTitle}>
          人生必备手册
        </h1>
        <p className={styles.heroSubtitle}>
          从生存到价值实现的完整路径
        </p>
        <p className={styles.heroDescription}>
          系统化的人生操作系统，助你在关键时刻做出更好的选择
        </p>
        <div className={styles.heroActions}>
          <Link className={styles.primaryButton} to="/docs/intro">
            开始阅读
          </Link>
          <Link className={styles.secondaryButton} to="/docs/basics">
            快速导航
          </Link>
        </div>
      </div>
      <div className={styles.heroVisual}>
        <div className={styles.pyramidContainer}>
          {/* 简化的金字塔层级展示 */}
          <div className={styles.pyramidLevel} style={{ '--level': 1 } as React.CSSProperties}>
            <span>意义价值</span>
          </div>
          <div className={styles.pyramidLevel} style={{ '--level': 2 } as React.CSSProperties}>
            <span>创造审美</span>
          </div>
          <div className={styles.pyramidLevel} style={{ '--level': 3 } as React.CSSProperties}>
            <span>人生智慧</span>
          </div>
          <div className={styles.pyramidLevel} style={{ '--level': 4 } as React.CSSProperties}>
            <span>关系经营</span>
          </div>
          <div className={styles.pyramidLevel} style={{ '--level': 5 } as React.CSSProperties}>
            <span>能力发展</span>
          </div>
          <div className={styles.pyramidLevel} style={{ '--level': 6 } as React.CSSProperties}>
            <span>生活技能</span>
          </div>
          <div className={styles.pyramidLevel} style={{ '--level': 7 } as React.CSSProperties}>
            <span>基础生存</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function DimensionsSection() {
  return (
    <section className={styles.dimensions}>
      <div className={styles.sectionHeader}>
        <h2>七大维度</h2>
        <p>人生是一个复杂系统，各个维度相互影响、相互支撑</p>
      </div>
      <div className={styles.dimensionGrid}>
        {dimensions.map((dim) => (
          <Link
            key={dim.title}
            to={dim.link}
            className={styles.dimensionCard}
            style={{ '--card-color': dim.color } as React.CSSProperties}
          >
            <span className={styles.dimensionIcon}>{dim.icon}</span>
            <div className={styles.dimensionInfo}>
              <h3>{dim.title}</h3>
              <span className={styles.dimensionSubtitle}>{dim.subtitle}</span>
              <p>{dim.description}</p>
            </div>
            <span className={styles.dimensionArrow}>→</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function PhilosophySection() {
  return (
    <section className={styles.philosophy}>
      <div className={styles.philosophyContent}>
        <h2>核心理念</h2>
        <div className={styles.philosophyGrid}>
          <div className={styles.philosophyItem}>
            <div className={styles.philosophyNumber}>01</div>
            <h3>系统性</h3>
            <p>人生各维度相互影响，不要孤立看待任何领域</p>
          </div>
          <div className={styles.philosophyItem}>
            <div className={styles.philosophyNumber}>02</div>
            <h3>长期主义</h3>
            <p>每天进步1%，一年后是37倍</p>
          </div>
          <div className={styles.philosophyItem}>
            <div className={styles.philosophyNumber}>03</div>
            <h3>实践导向</h3>
            <p>知道 → 理解 → 实践 → 内化</p>
          </div>
          <div className={styles.philosophyItem}>
            <div className={styles.philosophyNumber}>04</div>
            <h3>持续迭代</h3>
            <p>手册不是教条，而是不断迭代的知识体系</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function QuoteSection() {
  return (
    <section className={styles.quote}>
      <blockquote>
        <p>人生没有标准答案，但有更好的选择。</p>
        <p>愿你在探索中，找到属于自己的答案。</p>
      </blockquote>
    </section>
  );
}

function CTASection() {
  return (
    <section className={styles.cta}>
      <h2>开始你的探索之旅</h2>
      <p>健康是1，其他都是0。从基础生存开始，逐层向上。</p>
      <Link className={styles.ctaButton} to="/docs/intro">
        阅读总览
      </Link>
    </section>
  );
}

export default function Home(): React.ReactNode {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title="首页"
      description={siteConfig.tagline}
    >
      <main className={styles.main}>
        <HeroSection />
        <DimensionsSection />
        <PhilosophySection />
        <QuoteSection />
        <CTASection />
      </main>
    </Layout>
  );
}
