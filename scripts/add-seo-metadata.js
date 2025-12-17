/**
 * SEO 优化脚本 - 为文档添加 SEO 元数据
 * 用于批量更新文档的 frontmatter
 */

const fs = require('fs');
const path = require('path');

// SEO 元数据配置
const SEO_CONFIG = {
  // 基础生存
  'health.md': {
    description: '全面的健康管理指南，涵盖饮食营养、运动健身、睡眠管理、体检预防等方面，帮助你建立科学的健康生活方式。',
    keywords: ['健康管理', '饮食营养', '运动健身', '睡眠管理', '体检预防', '健康生活方式'],
  },
  'safety.md': {
    description: '人身安全与财产安全防护指南，包括居家安全、出行安全、网络安全、防骗防盗等实用技能。',
    keywords: ['安全防护', '人身安全', '财产安全', '网络安全', '防骗技巧'],
  },
  'mental-health.md': {
    description: '心理健康维护手册，包含情绪管理、压力应对、心理调适、自我疗愈等方法，帮助你保持心理健康。',
    keywords: ['心理健康', '情绪管理', '压力应对', '心理调适', '自我疗愈', '焦虑抑郁'],
  },
  // 能力发展
  'learning.md': {
    description: '高效学习方法指南，涵盖学习策略、记忆技巧、知识管理、终身学习等内容，助你持续提升认知能力。',
    keywords: ['学习方法', '高效学习', '记忆技巧', '知识管理', '终身学习', '认知升级'],
  },
  'career.md': {
    description: '职业发展规划手册，包括职业选择、职场进阶、跳槽转型、领导力培养等实用指南。',
    keywords: ['职业发展', '职业规划', '职场进阶', '跳槽转型', '领导力', '职场技能'],
  },
  'finance.md': {
    description: '个人财务管理指南，涵盖理财规划、投资入门、保险配置、税务筹划等内容，帮助你实现财务自由。',
    keywords: ['财务管理', '理财规划', '投资理财', '保险配置', '财务自由', '资产配置'],
  },
  'time-management.md': {
    description: '时间管理与效率提升手册，包含时间规划、任务管理、注意力控制、习惯养成等方法论。',
    keywords: ['时间管理', '效率提升', '任务管理', '注意力管理', '习惯养成', '番茄工作法'],
  },
  // 关系经营
  'intimate.md': {
    description: '亲密关系经营指南，涵盖恋爱技巧、婚姻经营、情感沟通、冲突解决等内容，帮助你建立幸福的亲密关系。',
    keywords: ['亲密关系', '恋爱技巧', '婚姻经营', '情感沟通', '冲突解决', '两性关系'],
  },
  'social.md': {
    description: '社交关系与人脉经营手册，包括社交技巧、人脉构建、有效沟通、社交礼仪等实用内容。',
    keywords: ['社交关系', '人脉经营', '社交技巧', '有效沟通', '人际交往', '社交礼仪'],
  },
  'parenting.md': {
    description: '科学育儿与子女教育指南，涵盖早期教育、亲子沟通、习惯培养、教育规划等内容。',
    keywords: ['子女教育', '育儿指南', '亲子沟通', '早期教育', '习惯培养', '家庭教育'],
  },
  // 人生智慧
  'decision-making.md': {
    description: '决策思维与判断力提升手册，包含决策框架、思维模型、认知偏差、理性决策等内容。',
    keywords: ['决策思维', '思维模型', '理性决策', '认知偏差', '判断力', '系统思考'],
  },
  'life-planning.md': {
    description: '人生规划与目标设定指南，涵盖人生目标、阶段规划、战略思维、长期主义等内容。',
    keywords: ['人生规划', '目标设定', '战略思维', '长期主义', '人生目标', '自我发展'],
  },
  'crisis.md': {
    description: '危机应对与逆境突破手册，包括危机处理、逆境成长、反脆弱、压力管理等实用方法。',
    keywords: ['危机应对', '逆境突破', '反脆弱', '压力管理', '逆境成长', '应急处理'],
  },
  // 生活技能
  'digital-life.md': {
    description: '数字生活与信息管理指南，涵盖数字工具、信息安全、在线隐私、数字素养等内容。',
    keywords: ['数字生活', '数字工具', '信息安全', '在线隐私', '数字素养', '效率工具'],
  },
  // 意义价值
  'self-awareness.md': {
    description: '自我认知与自我探索手册，包含性格分析、价值观探索、自我接纳、人格成长等内容。',
    keywords: ['自我认知', '自我探索', '性格分析', '价值观', '自我接纳', '人格成长'],
  },
  'self-realization.md': {
    description: '价值实现与人生意义探索指南，涵盖使命发现、价值创造、成就感获取、人生意义等内容。',
    keywords: ['价值实现', '人生意义', '使命感', '价值创造', '成就感', '自我实现'],
  },
  'spirituality.md': {
    description: '精神修养与哲学思考手册，包括心灵成长、哲学思考、冥想修行、精神追求等内容。',
    keywords: ['精神修养', '哲学思考', '心灵成长', '冥想', '精神追求', '内心平静'],
  },
  // 创造审美
  'creativity-training.md': {
    description: '创造力培养与创新思维手册，涵盖创意方法、创新思维、问题解决、想象力训练等内容。',
    keywords: ['创造力', '创新思维', '创意方法', '问题解决', '想象力', '创意训练'],
  },
  'aesthetics.md': {
    description: '审美能力与艺术修养提升指南，包括审美培养、艺术欣赏、美学素养、生活美学等内容。',
    keywords: ['审美能力', '艺术修养', '美学素养', '艺术欣赏', '生活美学', '审美教育'],
  },
  'critical-thinking.md': {
    description: '批判性思维与逻辑思考手册，涵盖逻辑推理、论证分析、辨别谬误、独立思考等内容。',
    keywords: ['批判性思维', '逻辑思考', '论证分析', '独立思考', '理性思维', '辨别谬误'],
  },
  'mind-body.md': {
    description: '身心灵整合与全人发展指南，包括身心连接、正念练习、能量管理、全人健康等内容。',
    keywords: ['身心灵', '全人发展', '正念', '能量管理', '身心健康', '整体健康'],
  },
};

// 处理文档目录
const docsDir = path.join(__dirname, '../docs');

function updateFrontmatter(filePath) {
  const fileName = path.basename(filePath);
  const seoConfig = SEO_CONFIG[fileName];

  if (!seoConfig) {
    console.log(`跳过: ${fileName} (无 SEO 配置)`);
    return;
  }

  let content = fs.readFileSync(filePath, 'utf-8');

  // 检查是否已有 frontmatter
  if (!content.startsWith('---')) {
    console.log(`跳过: ${fileName} (无 frontmatter)`);
    return;
  }

  // 解析现有 frontmatter
  const frontmatterEnd = content.indexOf('---', 3);
  if (frontmatterEnd === -1) {
    console.log(`跳过: ${fileName} (frontmatter 格式错误)`);
    return;
  }

  let frontmatter = content.slice(4, frontmatterEnd);
  const body = content.slice(frontmatterEnd + 3);

  // 移除已有的 keywords, description, image 行
  frontmatter = frontmatter
    .split('\n')
    .filter(line => {
      const trimmed = line.trim();
      return !trimmed.startsWith('keywords:') &&
             !trimmed.startsWith('description:') &&
             !trimmed.startsWith('image:');
    })
    .join('\n');

  // 添加 SEO 元数据
  const newFrontmatter = frontmatter.trim() + `
description: "${seoConfig.description}"
keywords: [${seoConfig.keywords.join(', ')}]
image: /img/social-card.svg`;

  const newContent = `---\n${newFrontmatter}\n---${body}`;

  fs.writeFileSync(filePath, newContent, 'utf-8');
  console.log(`已更新: ${fileName}`);
}

function processDirectory(dir) {
  const items = fs.readdirSync(dir);

  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      processDirectory(fullPath);
    } else if (item.endsWith('.md') && item !== 'intro.md') {
      updateFrontmatter(fullPath);
    }
  }
}

console.log('开始更新文档 SEO 元数据...\n');
processDirectory(docsDir);
console.log('\n完成!');
