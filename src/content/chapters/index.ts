import type { Chapter } from './types';
import { svgaToolsChapter } from './svga-tools';
import { aiGiftChapter } from './ai-gift';
import { vibeH5Chapter } from './vibe-h5';
import { creativeCollectionChapter } from './creative-collection';
import { aigcWorksChapter } from './aigc-works';

/**
 * 站点大页汇总：数组顺序 = 默认展示顺序（可被 src/config/navigation.ts 的 chapterOrder 覆盖）。
 * 新增一页：在本目录新建一个文件，导入后追加到下面的数组即可，不需要改展示层组件。
 * 删除一页：从数组移除（或用 navigation 的 hiddenChapters 临时隐藏）。
 */
export const CHAPTERS: Chapter[] = [
  svgaToolsChapter,
  aiGiftChapter,
  vibeH5Chapter,
  creativeCollectionChapter,
  aigcWorksChapter,
];

/** 既有作品 → 所属大页，用于封面散落照片跳转 */
export const PROJECT_TO_CHAPTER: Record<string, string> = {
  'svga-automation-tools': 'svga-tools',
  'ai-gift-generator': 'ai-gift',
  // 封面上的 AI 礼物折页卡（装饰卡）指向 H5 活动大页
  'ai-gift-fold-page': 'vibe-h5',
  'heytea-foldable-card': 'creative-collection',
  'thermal-receipt-printer': 'creative-collection',
  'chinese-heritage-pattern': 'creative-collection',
  'creative-micro-labs': 'creative-collection',
};

export type { Chapter, ChapterGroup, ChapterSection } from './types';
