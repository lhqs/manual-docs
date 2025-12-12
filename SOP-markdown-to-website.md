# Markdown 文档网站化 SOP

> 将 Markdown 文件夹转化为专业在线文档网站的标准操作流程

---

## 概述

**目标**：将本地 Markdown 文档集合转换为可在线访问的 Docusaurus 网站
**技术栈**：Docusaurus + TypeScript + pnpm
**预计耗时**：1-2 小时（视文档数量）

---

## 第一阶段：准备工作

### 1.1 分析源文档

```bash
# 查看文档结构
ls -laR /path/to/markdown-folder
```

**检查清单**：
- [ ] 统计文档数量和层级深度
- [ ] 识别分类结构（文件夹命名规则）
- [ ] 检查文件命名（中文/英文/数字前缀）
- [ ] 查看内部链接格式
- [ ] 识别特殊内容（ASCII图、表格、代码块）

### 1.2 创建映射配置

根据分析结果，规划：

| 原始名称 | 英文 slug | 排序 |
|---------|----------|------|
| 01-分类名 | 01-category | 1 |
| 文档名.md | doc-name | 1 |

---

## 第二阶段：项目初始化

### 2.1 创建 Docusaurus 项目

```bash
# 进入目标目录
cd /path/to/project

# 创建项目（如目录已存在，先创建临时目录再移动）
pnpm create docusaurus@latest . classic --typescript

# 或者
pnpm create docusaurus@latest temp-site classic --typescript
mv temp-site/* . && rm -rf temp-site
```

### 2.2 初始化 Git

```bash
git init
git add .
git commit -m "Initial commit"
```

### 2.3 清理默认文件

```bash
# 删除示例博客（如不需要）
rm -rf blog

# 如需自定义首页，删除默认首页
rm -rf src/pages/index.tsx src/pages/index.module.css
rm -rf src/components/HomepageFeatures
```

---

## 第三阶段：文档转换

### 3.1 创建转换脚本

创建 `scripts/convert-docs.js`：

```javascript
const fs = require('fs');
const path = require('path');

// ========== 配置区域（根据实际情况修改）==========

const FILE_MAPPING = {
  // 分类映射
  categories: {
    '01-分类名': {
      slug: '01-category',
      label: '分类名',
      position: 1,
      description: '分类描述'
    },
    // 添加更多分类...
  },

  // 文件映射
  files: {
    '文档名.md': { slug: 'doc-name', label: '文档名', position: 1 },
    // 添加更多文件...
  }
};

// ========== 核心逻辑（通常无需修改）==========

function buildLinkMapping() {
  const mapping = {};
  for (const [catCn, catConfig] of Object.entries(FILE_MAPPING.categories)) {
    const catSlug = catConfig.slug.replace(/^\d+-/, '');
    for (const [fileCn, fileConfig] of Object.entries(FILE_MAPPING.files)) {
      if (fileConfig.skip) continue;
      [`.\/${catCn}\/${fileCn}`, `${catCn}\/${fileCn}`, `.\/${fileCn}`, fileCn].forEach(p => {
        mapping[p] = `/${catSlug}/${fileConfig.slug}`;
      });
    }
  }
  return mapping;
}

const LINK_MAPPING = buildLinkMapping();

function generateFrontmatter(filename, categorySlug, fileConfig) {
  const lines = ['---', `title: "${fileConfig.label}"`, `sidebar_position: ${fileConfig.position}`];
  if (categorySlug) {
    lines.push(`slug: /${categorySlug.replace(/^\d+-/, '')}/${fileConfig.slug}`);
  } else {
    lines.push(`slug: /${fileConfig.slug}`);
  }
  lines.push('---', '');
  return lines.join('\n');
}

function convertLinks(content) {
  return content.replace(/\[([^\]]+)\]\(([^)]+\.md[^)]*)\)/g, (match, text, url) => {
    let decoded;
    try { decoded = decodeURIComponent(url); } catch { decoded = url; }
    const [basePath, anchor] = decoded.split('#');
    for (const [old, newPath] of Object.entries(LINK_MAPPING)) {
      if (basePath === old || basePath.endsWith(old)) {
        return `[${text}](${anchor ? `${newPath}#${anchor}` : newPath})`;
      }
    }
    return match;
  });
}

function escapeMdxSpecialChars(content) {
  const lines = content.split('\n');
  let inCodeBlock = false;
  return lines.map(line => {
    if (line.trim().startsWith('```')) { inCodeBlock = !inCodeBlock; return line; }
    if (inCodeBlock) return line;
    let result = '', inInlineCode = false;
    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === '`') { inInlineCode = !inInlineCode; result += char; }
      else if (char === '<' && !inInlineCode && /[0-9]/.test(line[i + 1])) { result += '\\<'; }
      else { result += char; }
    }
    return result;
  }).join('\n');
}

function processFile(sourcePath, outputPath, categorySlug, fileConfig) {
  console.log(`  处理: ${path.basename(sourcePath)} -> ${path.basename(outputPath)}`);
  let content = fs.readFileSync(sourcePath, 'utf-8');
  if (content.startsWith('---')) {
    const endIndex = content.indexOf('---', 3);
    if (endIndex !== -1) content = content.slice(endIndex + 3).trim();
  }
  content = convertLinks(content);
  content = escapeMdxSpecialChars(content);
  const frontmatter = generateFrontmatter(path.basename(sourcePath), categorySlug, fileConfig);
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, frontmatter + content, 'utf-8');
}

function generateCategoryConfig(categoryPath, config) {
  const catSlug = config.slug.replace(/^\d+-/, '');
  fs.writeFileSync(path.join(categoryPath, '_category_.json'), JSON.stringify({
    label: config.label,
    position: config.position,
    collapsed: false,
    link: { type: 'generated-index', title: config.label, description: config.description, slug: `/${catSlug}` }
  }, null, 2), 'utf-8');
}

function main() {
  const args = process.argv.slice(2);
  const sourceDir = path.resolve(args[args.indexOf('--source') + 1]);
  const outputDir = path.resolve(args[args.indexOf('--output') + 1]);

  console.log(`源目录: ${sourceDir}\n输出目录: ${outputDir}\n`);

  // 清空输出目录
  if (fs.existsSync(outputDir)) {
    fs.readdirSync(outputDir).forEach(f => {
      const p = path.join(outputDir, f);
      fs.statSync(p).isDirectory() ? fs.rmSync(p, { recursive: true }) : fs.unlinkSync(p);
    });
  }

  // 处理根目录文件
  console.log('处理根目录文件...');
  fs.readdirSync(sourceDir).filter(f => f.endsWith('.md')).forEach(file => {
    const config = FILE_MAPPING.files[file];
    if (!config || config.skip) return;
    processFile(path.join(sourceDir, file), path.join(outputDir, `${config.slug}.md`), null, config);
  });

  // 处理分类
  console.log('\n处理分类目录...');
  fs.readdirSync(sourceDir).filter(f => {
    const full = path.join(sourceDir, f);
    return fs.statSync(full).isDirectory() && FILE_MAPPING.categories[f];
  }).forEach(category => {
    const catConfig = FILE_MAPPING.categories[category];
    const catOutput = path.join(outputDir, catConfig.slug);
    console.log(`\n[${catConfig.label}]`);
    fs.mkdirSync(catOutput, { recursive: true });
    generateCategoryConfig(catOutput, catConfig);
    fs.readdirSync(path.join(sourceDir, category)).filter(f => f.endsWith('.md')).forEach(file => {
      const config = FILE_MAPPING.files[file];
      if (!config) { console.warn(`  跳过: ${file}`); return; }
      processFile(path.join(sourceDir, category, file), path.join(catOutput, `${config.slug}.md`), catConfig.slug, config);
    });
  });

  console.log('\n转换完成!');
}

main();
```

### 3.2 配置映射

编辑脚本中的 `FILE_MAPPING`，添加所有分类和文件的映射关系。

### 3.3 执行转换

```bash
node scripts/convert-docs.js --source /path/to/markdown-folder --output ./docs
```

---

## 第四阶段：网站配置

### 4.1 配置 docusaurus.config.ts

**关键配置项**：

```typescript
const config: Config = {
  title: '网站标题',
  tagline: '网站副标题',

  // 部署配置
  url: 'https://username.github.io',
  baseUrl: '/repo-name/',
  organizationName: 'username',
  projectName: 'repo-name',

  // 中文配置
  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  presets: [
    ['classic', {
      docs: {
        sidebarPath: './sidebars.ts',
        showLastUpdateTime: true,  // 需要 git
      },
      blog: false,  // 禁用博客
    }],
  ],

  themeConfig: {
    navbar: { /* 导航栏配置 */ },
    footer: { /* 页脚配置 */ },
  },
};
```

### 4.2 自定义主题样式

编辑 `src/css/custom.css`：

```css
:root {
  /* 主色调 - 可选配色 */
  --ifm-color-primary: #059669;  /* 墨绿 */
  /* --ifm-color-primary: #2563eb; */  /* 深蓝 */
  /* --ifm-color-primary: #7c3aed; */  /* 紫色 */

  /* 字体 */
  --ifm-font-family-base: -apple-system, 'Noto Sans SC', sans-serif;
}

/* 更多自定义样式... */
```

### 4.3 配置侧边栏

编辑 `sidebars.ts`：

```typescript
const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    { type: 'doc', id: 'intro', label: '总览' },
    { type: 'autogenerated', dirName: '.' },
  ],
};
```

---

## 第五阶段：首页设计（可选）

如需自定义首页，创建 `src/pages/index.tsx` 和 `src/pages/index.module.css`。

**首页结构建议**：
```
Hero Section（标题+副标题+按钮）
↓
内容卡片（分类/特性展示）
↓
核心理念/价值主张
↓
CTA（行动号召）
```

---

## 第六阶段：测试验证

### 6.1 本地预览

```bash
pnpm start
# 访问 http://localhost:3000/
```

### 6.2 构建检查

```bash
pnpm build
```

### 6.3 检查清单

- [ ] 所有页面可访问
- [ ] 内部链接正常
- [ ] ASCII 图表正确显示
- [ ] 表格格式正常
- [ ] 移动端响应正常
- [ ] 暗色模式正常

---

## 第七阶段：打包与部署

### 7.1 构建打包

```bash
# 执行构建
pnpm build

# 构建产物在 build/ 目录
ls build/
```

**构建产物结构**：
```
build/
├── index.html          # 首页
├── 404.html            # 404页面
├── sitemap.xml         # 站点地图
├── assets/             # JS/CSS 资源
├── docs/               # 文档页面
│   ├── intro/
│   ├── basics/
│   └── ...
└── img/                # 图片资源
```

---

### 7.2 GitHub Pages 部署

#### 方式一：使用 Docusaurus 部署命令（推荐）

**步骤 1：修改配置**

编辑 `docusaurus.config.ts`：

```typescript
const config: Config = {
  url: 'https://用户名.github.io',
  baseUrl: '/仓库名/',           // 如果是 用户名.github.io 仓库，则用 '/'
  organizationName: '用户名',    // GitHub 用户名或组织名
  projectName: '仓库名',         // GitHub 仓库名
  deploymentBranch: 'gh-pages', // 部署分支
  trailingSlash: false,
};
```

**步骤 2：创建 GitHub 仓库**

```bash
# 在 GitHub 上创建新仓库（不要初始化 README）

# 添加远程仓库
git remote add origin https://github.com/用户名/仓库名.git

# 推送代码
git push -u origin main
```

**步骤 3：执行部署**

```bash
# 使用 SSH（推荐）
USE_SSH=true pnpm deploy

# 或使用 HTTPS（需要输入密码/token）
GIT_USER=用户名 pnpm deploy
```

**步骤 4：配置 GitHub Pages**

1. 进入仓库 Settings → Pages
2. Source 选择 `Deploy from a branch`
3. Branch 选择 `gh-pages` / `/ (root)`
4. 点击 Save

**访问地址**：`https://用户名.github.io/仓库名/`

#### 方式二：GitHub Actions 自动部署

创建 `.github/workflows/deploy.yml`：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20

      - name: Install pnpm
        uses: pnpm/action-setup@v2
        with:
          version: 8

      - name: Install dependencies
        run: pnpm install

      - name: Build
        run: pnpm build

      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./build
```

---

### 7.3 Cloudflare Pages 部署

#### 方式一：连接 Git 仓库（推荐）

**步骤 1：登录 Cloudflare Dashboard**

访问 https://dash.cloudflare.com → Pages

**步骤 2：创建项目**

1. 点击 `Create a project`
2. 选择 `Connect to Git`
3. 授权并选择 GitHub 仓库

**步骤 3：配置构建设置**

```
Framework preset: None（或选择 Docusaurus）
Build command: pnpm build
Build output directory: build
Root directory: /（如果是 monorepo 则指定子目录）
```

**环境变量**（如需要）：
```
NODE_VERSION: 20
```

**步骤 4：部署**

点击 `Save and Deploy`，等待构建完成

**访问地址**：`https://项目名.pages.dev`

#### 方式二：直接上传（无需 Git）

```bash
# 1. 安装 Wrangler CLI
pnpm add -g wrangler

# 2. 登录 Cloudflare
wrangler login

# 3. 构建
pnpm build

# 4. 部署
wrangler pages deploy build --project-name=项目名
```

#### 自定义域名

1. 进入 Cloudflare Pages 项目设置
2. Custom domains → Add custom domain
3. 输入域名，按提示配置 DNS

---

### 7.4 Nginx 静态服务器部署

#### 步骤 1：构建并上传

```bash
# 本地构建
pnpm build

# 打包 build 目录
tar -czvf website.tar.gz build/

# 上传到服务器
scp website.tar.gz user@server:/tmp/

# SSH 到服务器
ssh user@server

# 解压到网站目录
sudo tar -xzvf /tmp/website.tar.gz -C /var/www/
sudo mv /var/www/build /var/www/life-handbook
```

#### 步骤 2：配置 Nginx

创建配置文件 `/etc/nginx/sites-available/life-handbook`：

```nginx
server {
    listen 80;
    server_name your-domain.com;  # 替换为你的域名

    root /var/www/life-handbook;
    index index.html;

    # Gzip 压缩
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml;

    # 静态资源缓存
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # SPA 路由支持
    location / {
        try_files $uri $uri/ /index.html;
    }

    # 404 页面
    error_page 404 /404.html;
}
```

#### 步骤 3：启用配置

```bash
# 创建软链接
sudo ln -s /etc/nginx/sites-available/life-handbook /etc/nginx/sites-enabled/

# 测试配置
sudo nginx -t

# 重载 Nginx
sudo systemctl reload nginx
```

#### 步骤 4：配置 HTTPS（推荐）

```bash
# 安装 Certbot
sudo apt install certbot python3-certbot-nginx

# 自动配置 SSL
sudo certbot --nginx -d your-domain.com

# 自动续期测试
sudo certbot renew --dry-run
```

#### 配置子路径部署

如果网站部署在子路径（如 `example.com/docs/`）：

1. 修改 `docusaurus.config.ts`：
```typescript
baseUrl: '/docs/',
```

2. Nginx 配置：
```nginx
location /docs/ {
    alias /var/www/life-handbook/;
    try_files $uri $uri/ /docs/index.html;
}
```

---

### 7.5 Vercel 部署

#### 方式一：命令行部署

```bash
# 1. 安装 Vercel CLI
pnpm add -g vercel

# 2. 登录
vercel login

# 3. 部署（首次会创建项目）
vercel

# 4. 生产部署
vercel --prod
```

#### 方式二：连接 Git 仓库

1. 访问 https://vercel.com
2. Import Git Repository
3. 选择仓库，自动检测 Docusaurus
4. 点击 Deploy

**访问地址**：`https://项目名.vercel.app`

---

### 7.6 Netlify 部署

#### 方式一：拖拽部署

1. 执行 `pnpm build`
2. 访问 https://app.netlify.com/drop
3. 将 `build/` 文件夹拖入页面

#### 方式二：连接 Git 仓库

1. 访问 https://app.netlify.com
2. Add new site → Import an existing project
3. 选择 GitHub 仓库
4. 配置构建设置：
   - Build command: `pnpm build`
   - Publish directory: `build`

**访问地址**：`https://项目名.netlify.app`

---

### 7.7 部署配置对照表

| 平台 | baseUrl 配置 | 构建命令 | 输出目录 |
|-----|-------------|---------|---------|
| GitHub Pages (仓库名) | `/仓库名/` | `pnpm build` | `build` |
| GitHub Pages (用户站点) | `/` | `pnpm build` | `build` |
| Cloudflare Pages | `/` | `pnpm build` | `build` |
| Vercel | `/` | `pnpm build` | `build` |
| Netlify | `/` | `pnpm build` | `build` |
| Nginx (根路径) | `/` | `pnpm build` | `build` |
| Nginx (子路径) | `/子路径/` | `pnpm build` | `build` |

---

### 7.8 部署后检查清单

- [ ] 首页正常加载
- [ ] 所有文档页面可访问
- [ ] 内部链接跳转正常
- [ ] 图片和静态资源加载正常
- [ ] 移动端响应正常
- [ ] HTTPS 证书有效（如配置）
- [ ] 404 页面正常显示

---

## 常见问题处理

### MDX 编译错误

**问题**：`<6g/天` 被解析为 JSX 标签
**解决**：转换脚本中添加 `escapeMdxSpecialChars` 函数

### Git 相关错误

**问题**：`showLastUpdateTime` 需要 git 仓库
**解决**：初始化 git 或禁用该选项

### 链接报错

**问题**：`onBrokenLinks: 'throw'` 导致构建失败
**解决**：检查链接映射配置，或临时改为 `'warn'`

---

## 文件清单

```
project/
├── docs/                    # 转换后的文档
│   ├── intro.md
│   └── 01-category/
│       ├── _category_.json
│       └── doc-name.md
├── src/
│   ├── css/custom.css       # 自定义样式
│   └── pages/               # 自定义页面
│       ├── index.tsx
│       └── index.module.css
├── static/img/              # 静态资源
├── scripts/
│   └── convert-docs.js      # 转换脚本
├── docusaurus.config.ts     # 主配置
├── sidebars.ts              # 侧边栏配置
└── package.json
```

---

## 复用要点

1. **转换脚本**：修改 `FILE_MAPPING` 配置即可适应新文档
2. **CSS 样式**：可直接复用，仅需调整主色调
3. **首页模板**：修改内容和链接即可复用
4. **配置模板**：保存为模板，新项目复制修改

---

**版本**: v1.0
**更新日期**: 2025-12-12
