/**
 * 站点级配置：站点标题、SEO 描述、联系方式、页脚署名。
 * 改标题 / 描述 / 邮箱只需改这里，展示层组件不用动。
 *
 * 注意：index.html 里有一份静态 title 与 description，只作为不执行 JS 的爬虫兜底，
 * 运行时以本文件为准；两者建议保持一致。
 */
export const SITE = {
  /** 浏览器标签页标题 */
  title: 'CNCYY - 个人作品集',
  /** SEO / 分享卡片描述 */
  description:
    '独立交互与数字产品设计师作品集：SVGA 动效工具、AI 礼物文生图、拟物折叠小卡与热敏小票机。',
  /** 页脚卡套上的邮箱，点击复制 */
  email: '961947088@qq.com',
  /** 页脚右下角署名 */
  footerBrand: 'CNCYY.',
};
