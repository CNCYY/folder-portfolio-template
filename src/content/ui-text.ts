/**
 * 展示层固定文案：改界面上的功能标签 / 提示语只改这个文件。
 * 这里只放「界面语言」，作品内容在 src/data/ 下。
 */
export const UI_TEXT = {
  hero: {
    /** 封面硫酸纸页眉英文大写标题（带重影） */
    sheetTitle: 'PORTFOLIO',
    /** 文件夹侧边模切小标签 */
    folderTab: '2026 portfolio',
    /** 文件夹口袋上的签名 */
    signature: 'Your Studio',
    /** AIGC 缩略卡悬停时出现的手写小字 */
    aigcThumbLabel: 'AIGC 产出',
    /**
     * 封面硫酸纸目录的说明文案：序号与标题自动取自大页（chapters 的 number / title），
     * 这里只配每条下面的说明行，key 是大页 id；数组里可写 0～2 行，留空则不渲染。
     */
    sheetNotes: {
      'svga-tools': ['内部效率工具 / 业务流程优化', '需求抽象、功能设计、开发与独立交付'],
      'ai-gift': ['AI 应用探索 / 社交互动玩法', '玩法机制、AI 工作流、系统衔接'],
      'vibe-h5': ['AI 辅助落地 / 社交互动玩法', '用 AI 把创意快速做成可上线页面'],
      'creative-collection': ['个人创意原型', '视觉探索、交互实验、快速实现'],
      'aigc-works': ['生成内容的尝试'],
    } as Record<string, string[]>,
  },
  chapter: {
    /** 介绍区「背景」小标题 */
    backgroundLabel: '背景',
    /** 术语「SVGA 文件」的叫法 */
    svgaTerm: 'SVGA 文件',
    /** 悬停术语时弹出的解释 */
    svgaTermNote:
      'SVGA 是由 YY 团队开发出来的一种跨平台的开源动画格式，广泛用于直播间的礼物物料特效、App 引导页及交互动效',
  },
  aigc: {
    /** 视频未开声音时的悬停提示 */
    playSoundHint: '点击播放声音',
    /** 视频占位卡的尺寸标注（后接序号，如 9:16 · 01） */
    emptySlotLabel: '9:16',
  },
  link: {
    /** 手绘外框链接文字 */
    handDrawnLabel: 'LINK',
    /** 手绘外框链接的无障碍说明 */
    handDrawnAria: '在线体验',
    /** GitHub 链接文字 */
    githubLabel: 'GitHub',
    /** 在线体验链接文字 */
    siteLabel: 'LINK',
  },
  footer: {
    /** 卡套图片替代文字 */
    emailAlt: 'Contact me 卡套',
    /** 邮箱按钮无障碍说明 */
    emailAria: '复制邮箱地址',
    /** 悬停提示：可点击复制 */
    copyHint: '点击复制',
    /** 复制成功提示 */
    copiedHint: '已复制',
  },
  search: {
    /** 搜索框占位文字 */
    placeholder: 'Search works, prototypes, audio instruments, tags...',
    /** 无结果提示，{query} 会被替换成用户输入 */
    empty: 'No matching archival entries found for "{query}".',
  },
};
