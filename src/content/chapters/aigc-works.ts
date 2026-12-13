import type { Chapter } from './types';

/**
 * 第 5 页：AIGC 产出（横向 9:16 视频，src 为 null 时渲染占位卡）
 * 换成你的作品：改 src 与 caption 即可；暂时没有的视频把 src 写成 null。
 */
export const aigcWorksChapter: Chapter = {
  id: 'aigc-works',
  roman: 'V',
  number: '05',
  title: 'AIGC 产出',
  tabLabel: 'AIGC 产出',
  tabActive: 'AIGC WORKS',
  group: 'interaction',
  coreValue: '',
  meta: [],
  videoRow: [
    { src: '/assets/placeholder/cover-9x16.svg', caption: '示例 01' },
    { src: '/assets/placeholder/cover-9x16.svg', caption: '示例 02' },
    { src: '/assets/placeholder/cover-9x16.svg', caption: '示例 03' },
    { src: '/assets/placeholder/cover-9x16.svg', caption: '示例 04' },
  ],
  sections: [],
};
