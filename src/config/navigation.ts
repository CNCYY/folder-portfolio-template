import { CHAPTERS, type Chapter } from '../content/chapters';

/**
 * 导航与大页顺序配置：调整页面顺序、临时隐藏某一页、改侧边索引文案都在这里。
 * 大页内容本身写在 src/content/chapters/（一章一文件），这里只消费它们的 id。
 */
export const NAVIGATION = {
  /** 封面（Hero）在侧边索引里的标签 */
  heroTabLabel: '封面',
  /** 页脚区域的索引标签 */
  footerTabLabel: 'Contact me',
  /**
   * 大页顺序：填 chapters 里的 id。
   * 留空 = 按 chapters 数组顺序；未列出的 id 会按原顺序排在已列出的之后。
   */
  chapterOrder: [] as string[],
  /** 不在站点中展示的大页 id（内容保留，去掉 id 即可恢复） */
  hiddenChapters: [] as string[],
};

/** 按上面的配置过滤 + 排序后的大页列表，App 只消费这个结果 */
export const resolveChapters = (chapters: Chapter[] = CHAPTERS): Chapter[] => {
  const visible = chapters.filter((ch) => !NAVIGATION.hiddenChapters.includes(ch.id));
  const order = NAVIGATION.chapterOrder;
  if (order.length === 0) return visible;

  const rank = (id: string) => {
    const index = order.indexOf(id);
    return index === -1 ? order.length : index;
  };
  return [...visible].sort((a, b) => rank(a.id) - rank(b.id));
};
