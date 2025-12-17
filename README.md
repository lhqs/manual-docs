# 人生必备手册

> 从生存到价值实现的完整路径 - 系统化的人生操作系统

[![Website](https://img.shields.io/website?url=https%3A%2F%2Fdocs.manual.ninthfeast.com)](https://docs.manual.ninthfeast.com)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)

## 简介

人生必备手册是一套系统化的人生指南，涵盖七大核心维度，助你在人生关键时刻做出更好的选择。

**在线访问**: [https://docs.manual.ninthfeast.com](https://docs.manual.ninthfeast.com)

## 七大维度

| 维度 | 关键词 | 内容 |
|-----|-------|------|
| 🛡️ 基础生存 | Be | 健康管理、心理健康、安全防护 |
| 📈 能力发展 | How | 学习成长、职业发展、财务管理、时间管理 |
| 💑 关系经营 | Who | 亲密关系、社交关系、子女教育 |
| 🧠 人生智慧 | Think | 决策思维、人生规划、危机应对 |
| 🏠 生活技能 | Do | 数字生活、日常技能 |
| 🌟 意义价值 | Why | 自我认知、价值实现、精神修养 |
| 🎨 创造审美 | Create | 创造力、审美、批判思维 |

## 技术栈

- **框架**: [Docusaurus 3.x](https://docusaurus.io/)
- **包管理**: pnpm
- **语言**: TypeScript
- **部署**: Cloudflare Pages

## 本地开发

### 环境要求

- Node.js >= 18
- pnpm >= 8

### 安装依赖

```bash
pnpm install
```

### 启动开发服务器

```bash
pnpm start
```

访问 http://localhost:3000 查看网站。

### 构建

```bash
pnpm build
```

构建产物位于 `build/` 目录。

### 本地预览构建结果

```bash
pnpm serve
```

## 项目结构

```
├── docs/                    # 文档内容
│   ├── intro.md            # 总览页面
│   ├── 01-basics/          # 基础生存手册
│   ├── 02-development/     # 能力发展手册
│   ├── 03-relationships/   # 关系经营手册
│   ├── 04-wisdom/          # 人生智慧手册
│   ├── 05-life-skills/     # 生活技能手册
│   ├── 06-meaning/         # 意义价值手册
│   └── 07-creativity/      # 创造与审美手册
├── src/
│   ├── css/custom.css      # 自定义样式
│   └── pages/              # 自定义页面
│       ├── index.tsx       # 首页
│       └── index.module.css
├── static/
│   ├── img/                # 静态图片
│   └── robots.txt          # SEO 配置
├── scripts/
│   ├── convert-docs.js     # 文档转换脚本
│   └── add-seo-metadata.js # SEO 元数据脚本
├── docusaurus.config.ts    # Docusaurus 配置
├── sidebars.ts             # 侧边栏配置
└── package.json
```

## 部署

### Cloudflare Pages

1. 连接 Git 仓库到 Cloudflare Pages
2. 配置构建设置:
   - 构建命令: `pnpm build`
   - 输出目录: `build`
   - Node.js 版本: 18+

### 其他平台

参考 [SOP-markdown-to-website.md](./SOP-markdown-to-website.md) 中的部署指南，支持:
- GitHub Pages
- Vercel
- Netlify
- Nginx

## SEO 配置

网站已配置完整的 SEO 优化:

- ✅ Meta 标签 (description, keywords, author)
- ✅ Open Graph 协议
- ✅ Twitter Card
- ✅ 结构化数据 (JSON-LD)
- ✅ Sitemap 自动生成
- ✅ robots.txt
- ✅ Canonical URL

## 作者

**lhqs** - lhqs1314@gmail.com

## 许可证

MIT License
