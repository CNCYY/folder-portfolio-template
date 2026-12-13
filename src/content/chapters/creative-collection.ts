import type { Chapter } from './types';

/**
 * 第 4 页：个人创意集锦（示例项目）
 * 版式：showcase（左列介绍 + 图片轮播 / 中列视频 / 右列列表）。
 */
export const creativeCollectionChapter: Chapter = {
  id: 'creative-collection',
  roman: 'IV',
  number: '04',
  title: '个人创意集锦',
  tabLabel: '创意集锦',
  tabActive: 'CREATIVE LABS',
  group: 'interaction',
  showcase: true,
  coreValue: '一些围绕日常视觉元素的小工具与展示实验',
  meta: [
    { label: '项目类型', value: '个人创意实验' },
    { label: '形态', value: '可视化小工具 / 交互原型' },
    { label: '个人角色', value: '构思、视觉与交互、前端实现' },
  ],
  sections: [
    {
      id: 'fold-card',
      index: '01',
      title: '折叠小卡照片展示器',
      lead: '示例：滑动划开封口，露出藏在折层里的照片',
      projectId: 'heytea-foldable-card',
      video: '/assets/placeholder/cover-3x4.svg',
      // TODO 有线上地址时补上，会渲染成手绘 LINK
      // site: 'https://your-demo.example.com/',
    },
    {
      id: 'receipt-photo',
      index: '02',
      title: '票据与照片组合工具',
      lead: '示例：把票据版式与个人照片组合呈现',
      projectId: 'thermal-receipt-printer',
      video: '/assets/placeholder/cover-3x4.svg',
      board: {
        items: [
          '/assets/placeholder/receipt-01.svg',
          '/assets/placeholder/receipt-02.svg',
          '/assets/placeholder/receipt-03.svg',
          '/assets/placeholder/receipt-04.svg',
          '/assets/placeholder/receipt-05.svg',
          '/assets/placeholder/receipt-06.svg',
        ],
      },
    },
    {
      id: 'player-photo',
      index: '03',
      title: '播放器与照片组合工具',
      lead: '示例：CD 播放器 + live 图 / 视频的展示方式',
      video: '/assets/placeholder/cover-3x4.svg',
    },
    {
      id: 'heritage-pattern',
      index: '04',
      title: '古画纹样美化工具',
      lead: '示例：传统纹样的视觉处理与效果表达',
      projectId: 'chinese-heritage-pattern',
      video: '/assets/placeholder/cover-3x4.svg',
      // TODO 同上
      // site: 'https://your-demo.example.com/',
      images: [
        '/assets/placeholder/pattern-01.svg',
        '/assets/placeholder/pattern-02.svg',
        '/assets/placeholder/pattern-03.svg',
        '/assets/placeholder/pattern-04.svg',
      ],
    },
  ],
};
