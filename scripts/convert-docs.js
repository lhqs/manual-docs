/**
 * Markdown 文档批量转换脚本
 *
 * 功能：
 * 1. 自动添加 frontmatter
 * 2. 转换中文文件名为英文 slug
 * 3. 修复相对链接为 Docusaurus 格式
 * 4. 生成 _category_.json 分类配置
 *
 * 使用方法：
 * node scripts/convert-docs.js --source ./源文件夹 --output ./docs
 */

const fs = require('fs');
const path = require('path');

// 文件名映射配置
const FILE_MAPPING = {
  // 分类映射
  categories: {
    '01-基础生存手册': { slug: '01-basics', label: '基础生存手册', position: 1, description: '健康、安全、心理 - 安身立命之本' },
    '02-能力发展手册': { slug: '02-development', label: '能力发展手册', position: 2, description: '学习、职业、财务、时间 - 个人成长引擎' },
    '03-关系经营手册': { slug: '03-relationships', label: '关系经营手册', position: 3, description: '亲密、社交、子女教育 - 社会连接网络' },
    '04-人生智慧手册': { slug: '04-wisdom', label: '人生智慧手册', position: 4, description: '决策、规划、危机应对 - 选择的智慧' },
    '05-生活技能手册': { slug: '05-life-skills', label: '生活技能手册', position: 5, description: '数字生活 - 高质量生活指南' },
    '06-意义价值手册': { slug: '06-meaning', label: '意义价值手册', position: 6, description: '自我认知、价值实现、精神修养 - 自我实现之路' },
    '07-创造与审美手册': { slug: '07-creativity', label: '创造与审美手册', position: 7, description: '创造力、审美、批判思维、身心连接 - AI时代核心竞争力' },
  },

  // 文件映射
  files: {
    '00-总览·人生必备手册体系.md': { slug: 'intro', label: '人生必备手册体系', position: 1 },
    'README.md': { slug: 'readme', label: '项目说明', position: -1, skip: true },
    '健康管理手册.md': { slug: 'health', label: '健康管理手册', position: 1 },
    '安全防护手册.md': { slug: 'safety', label: '安全防护手册', position: 2 },
    '心理健康手册.md': { slug: 'mental-health', label: '心理健康手册', position: 3 },
    '学习成长手册.md': { slug: 'learning', label: '学习成长手册', position: 1 },
    '时间管理手册.md': { slug: 'time-management', label: '时间管理手册', position: 2 },
    '职业发展手册.md': { slug: 'career', label: '职业发展手册', position: 3 },
    '财务管理手册.md': { slug: 'finance', label: '财务管理手册', position: 4 },
    '亲密关系手册.md': { slug: 'intimate', label: '亲密关系手册', position: 1 },
    '子女教育手册.md': { slug: 'parenting', label: '子女教育手册', position: 2 },
    '社交关系手册.md': { slug: 'social', label: '社交关系手册', position: 3 },
    '人生规划手册.md': { slug: 'life-planning', label: '人生规划手册', position: 1 },
    '决策思维手册.md': { slug: 'decision-making', label: '决策思维手册', position: 2 },
    '危机应对手册.md': { slug: 'crisis', label: '危机应对手册', position: 3 },
    '数字生活手册.md': { slug: 'digital-life', label: '数字生活手册', position: 1 },
    '价值实现手册.md': { slug: 'self-realization', label: '价值实现手册', position: 1 },
    '精神修养手册.md': { slug: 'spirituality', label: '精神修养手册', position: 2 },
    '自我认知手册.md': { slug: 'self-awareness', label: '自我认知手册', position: 3 },
    '审美修养手册.md': { slug: 'aesthetics', label: '审美修养手册', position: 1 },
    '身心连接手册.md': { slug: 'mind-body', label: '身心连接手册', position: 2 },
    '创造力培养手册.md': { slug: 'creativity-training', label: '创造力培养手册', position: 3 },
    '批判性思维手册.md': { slug: 'critical-thinking', label: '批判性思维手册', position: 4 },
  }
};

// 构建链接映射表
function buildLinkMapping() {
  const mapping = {};

  // 根目录文件
  mapping['./00-总览·人生必备手册体系.md'] = '/intro';
  mapping['00-总览·人生必备手册体系.md'] = '/intro';

  // 分类下的文件
  for (const [catCn, catConfig] of Object.entries(FILE_MAPPING.categories)) {
    const catSlug = catConfig.slug.replace(/^\d+-/, '');

    for (const [fileCn, fileConfig] of Object.entries(FILE_MAPPING.files)) {
      if (fileConfig.skip) continue;

      // 构建各种可能的相对路径格式
      const paths = [
        `./${catCn}/${fileCn}`,
        `${catCn}/${fileCn}`,
        `./${fileCn}`,
        `${fileCn}`,
      ];

      const targetPath = `/${catSlug}/${fileConfig.slug}`;

      paths.forEach(p => {
        mapping[p] = targetPath;
      });
    }
  }

  return mapping;
}

const LINK_MAPPING = buildLinkMapping();

/**
 * 生成 frontmatter
 */
function generateFrontmatter(filename, categorySlug, fileConfig) {
  const lines = [
    '---',
    `title: "${fileConfig.label}"`,
    `sidebar_label: "${fileConfig.label}"`,
    `sidebar_position: ${fileConfig.position}`,
  ];

  if (categorySlug) {
    const catSlug = categorySlug.replace(/^\d+-/, '');
    lines.push(`slug: /${catSlug}/${fileConfig.slug}`);
  } else {
    lines.push(`slug: /${fileConfig.slug}`);
  }

  // 添加关键词
  lines.push(`keywords: [人生手册, ${fileConfig.label}]`);

  lines.push('---');
  lines.push('');

  return lines.join('\n');
}

/**
 * 转换 markdown 内容中的链接
 */
function convertLinks(content) {
  // 匹配 markdown 链接 [text](url)
  const linkRegex = /\[([^\]]+)\]\(([^)]+\.md[^)]*)\)/g;

  return content.replace(linkRegex, (match, text, url) => {
    // 解码 URL 编码的中文
    let decodedUrl;
    try {
      decodedUrl = decodeURIComponent(url);
    } catch {
      decodedUrl = url;
    }

    // 移除锚点
    const [basePath, anchor] = decodedUrl.split('#');

    // 查找映射
    for (const [oldPath, newPath] of Object.entries(LINK_MAPPING)) {
      if (basePath === oldPath || basePath.endsWith(oldPath)) {
        const newUrl = anchor ? `${newPath}#${anchor}` : newPath;
        return `[${text}](${newUrl})`;
      }
    }

    // 如果没找到映射，尝试直接转换
    for (const [fileCn, fileConfig] of Object.entries(FILE_MAPPING.files)) {
      if (fileConfig.skip) continue;
      if (basePath.includes(fileCn)) {
        // 找到对应的分类
        for (const [catCn, catConfig] of Object.entries(FILE_MAPPING.categories)) {
          if (basePath.includes(catCn)) {
            const catSlug = catConfig.slug.replace(/^\d+-/, '');
            const newPath = `/${catSlug}/${fileConfig.slug}`;
            const newUrl = anchor ? `${newPath}#${anchor}` : newPath;
            return `[${text}](${newUrl})`;
          }
        }
      }
    }

    // 如果还是没找到，记录警告但保留原链接
    console.warn(`  警告: 未找到链接映射: ${url}`);
    return match;
  });
}

/**
 * 转义 MDX 中的特殊字符
 * MDX 会将 < 后跟数字解析为 JSX 标签，需要转义
 */
function escapeMdxSpecialChars(content) {
  // 转义 < 后跟数字的情况（如 <6g/天 -> \<6g/天）
  // 但要避免转义代码块内的内容
  const lines = content.split('\n');
  let inCodeBlock = false;

  const processedLines = lines.map(line => {
    // 检测代码块边界
    if (line.trim().startsWith('```')) {
      inCodeBlock = !inCodeBlock;
      return line;
    }

    // 在代码块内不做处理
    if (inCodeBlock) {
      return line;
    }

    // 转义 < 后跟数字（但不在代码块或行内代码中）
    // 处理行内代码之外的部分
    let result = '';
    let inInlineCode = false;

    for (let i = 0; i < line.length; i++) {
      const char = line[i];

      if (char === '`') {
        inInlineCode = !inInlineCode;
        result += char;
      } else if (char === '<' && !inInlineCode) {
        // 检查下一个字符是否是数字
        const nextChar = line[i + 1];
        if (nextChar && /[0-9]/.test(nextChar)) {
          result += '\\<';
        } else {
          result += char;
        }
      } else {
        result += char;
      }
    }

    return result;
  });

  return processedLines.join('\n');
}

/**
 * 处理单个文件
 */
function processFile(sourcePath, outputPath, categorySlug, fileConfig) {
  console.log(`  处理: ${path.basename(sourcePath)} -> ${path.basename(outputPath)}`);

  // 读取原文件
  let content = fs.readFileSync(sourcePath, 'utf-8');

  // 检查是否已有 frontmatter
  const hasFrontmatter = content.startsWith('---');

  if (hasFrontmatter) {
    // 如果已有 frontmatter，替换它
    const endIndex = content.indexOf('---', 3);
    if (endIndex !== -1) {
      content = content.slice(endIndex + 3).trim();
    }
  }

  // 转换链接
  content = convertLinks(content);

  // 转义 MDX 特殊字符
  content = escapeMdxSpecialChars(content);

  // 生成新的 frontmatter
  const frontmatter = generateFrontmatter(
    path.basename(sourcePath),
    categorySlug,
    fileConfig
  );

  // 组合最终内容
  const finalContent = frontmatter + content;

  // 确保输出目录存在
  const outputDir = path.dirname(outputPath);
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // 写入文件
  fs.writeFileSync(outputPath, finalContent, 'utf-8');
}

/**
 * 生成分类配置文件
 */
function generateCategoryConfig(categoryPath, categoryConfig) {
  const catSlug = categoryConfig.slug.replace(/^\d+-/, '');
  const config = {
    label: categoryConfig.label,
    position: categoryConfig.position,
    collapsed: false,
    link: {
      type: 'generated-index',
      title: categoryConfig.label,
      description: categoryConfig.description,
      slug: `/${catSlug}`,
    },
  };

  const configPath = path.join(categoryPath, '_category_.json');
  fs.writeFileSync(configPath, JSON.stringify(config, null, 2), 'utf-8');
  console.log(`  生成: _category_.json`);
}

/**
 * 主函数
 */
function main() {
  const args = process.argv.slice(2);

  let sourceDir = args[args.indexOf('--source') + 1];
  let outputDir = args[args.indexOf('--output') + 1];

  if (!sourceDir || !outputDir) {
    console.log('使用方法: node convert-docs.js --source ./人生必备手册 --output ./docs');
    process.exit(1);
  }

  sourceDir = path.resolve(sourceDir);
  outputDir = path.resolve(outputDir);

  console.log(`源目录: ${sourceDir}`);
  console.log(`输出目录: ${outputDir}`);
  console.log('');

  // 确保输出目录存在
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // 清空原有的 docs 目录（保留必要文件）
  const existingFiles = fs.readdirSync(outputDir);
  for (const file of existingFiles) {
    const filePath = path.join(outputDir, file);
    if (fs.statSync(filePath).isDirectory()) {
      fs.rmSync(filePath, { recursive: true });
    } else if (file !== '.gitkeep') {
      fs.unlinkSync(filePath);
    }
  }

  let totalFiles = 0;

  // 处理根目录文件
  console.log('处理根目录文件...');
  const rootFiles = fs.readdirSync(sourceDir).filter(f => f.endsWith('.md'));

  for (const file of rootFiles) {
    const fileConfig = FILE_MAPPING.files[file];
    if (!fileConfig || fileConfig.skip) continue;

    const sourcePath = path.join(sourceDir, file);
    const outputPath = path.join(outputDir, `${fileConfig.slug}.md`);

    processFile(sourcePath, outputPath, null, fileConfig);
    totalFiles++;
  }

  // 处理各个分类
  console.log('\n处理分类目录...');
  const categories = fs.readdirSync(sourceDir).filter(f => {
    const fullPath = path.join(sourceDir, f);
    return fs.statSync(fullPath).isDirectory() && FILE_MAPPING.categories[f];
  });

  for (const category of categories) {
    const categoryConfig = FILE_MAPPING.categories[category];
    const categorySourcePath = path.join(sourceDir, category);
    const categoryOutputPath = path.join(outputDir, categoryConfig.slug);

    console.log(`\n[${categoryConfig.label}]`);

    // 确保分类目录存在
    if (!fs.existsSync(categoryOutputPath)) {
      fs.mkdirSync(categoryOutputPath, { recursive: true });
    }

    // 生成分类配置
    generateCategoryConfig(categoryOutputPath, categoryConfig);

    // 处理分类下的文件
    const files = fs.readdirSync(categorySourcePath).filter(f => f.endsWith('.md'));

    for (const file of files) {
      const fileConfig = FILE_MAPPING.files[file];
      if (!fileConfig) {
        console.warn(`  跳过: ${file} (未在映射中配置)`);
        continue;
      }

      const sourcePath = path.join(categorySourcePath, file);
      const outputPath = path.join(categoryOutputPath, `${fileConfig.slug}.md`);

      processFile(sourcePath, outputPath, categoryConfig.slug, fileConfig);
      totalFiles++;
    }
  }

  console.log(`\n转换完成! 共处理 ${totalFiles} 个文件`);
}

main();
