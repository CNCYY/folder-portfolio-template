/**
 * 站点级配置：站点标题、SEO 描述、联系方式、页脚署名。
 * 改标题 / 描述 / 邮箱只需改这里，展示层组件不用动。
 *
 * 注意：index.html 里有一份静态 title 与 description，只作为不执行 JS 的爬虫兜底，
 * 运行时以本文件为准；两者建议保持一致。
 */
export const SITE = {
  /** 浏览器标签页标题 */
  title: '你的名字 - 作品集',
  /** SEO / 分享卡片描述 */
  description: '个人作品集示例：效率工具、AI 玩法、交互原型与视觉实验。',
  /** 页脚卡套上的邮箱，点击复制 */
  email: 'you@example.com',
  /** 页脚右下角署名 */
  footerBrand: 'YOUR NAME.',
  /** 页脚「Contact me」卡套里紫色卡片的配色：改这几个色值即可换卡片颜色 */
  badge: {
    /** 卡片渐变起始色（左上） */
    paperFrom: '#F3EEFA',
    /** 卡片渐变结束色（右下） */
    paperTo: '#E9E2F4',
    /** 卡片描边色 */
    border: '#DED6EC',
    /** 标题与底部条纹的颜色 */
    ink: '#3E3B52',
  },
};
