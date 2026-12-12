import type { Chapter } from './types';

/** 第 4 页：个人创意集锦 */
export const creativeCollectionChapter: Chapter = {
  id: 'creative-collection',
  roman: 'IV',
  number: '04',
  title: '个人创意集锦',
  tabLabel: '创意集锦',
  tabActive: 'CREATIVE LABS',
  group: 'interaction',
  showcase: true,
  coreValue: '结合日常视觉元素的图片展示工具创意',
  meta: [
    { label: '项目类型', value: '个人创意实验' },
    { label: '形态', value: '可视化小工具 / 交互原型' },
    { label: '个人角色', value: '构思、视觉与交互、前端实现' },
  ],
  sections: [
    {
      id: 'fold-card',
      index: '01',
      title: '仿喜茶折叠小卡周边照片展示工具',
      lead: '小红书1w+浏览；小工具200+使用；200+分享',
      projectId: 'heytea-foldable-card',
      video: '/assets/aistudio/tool-collection/01_x264.mp4',
      site: 'https://www.xiaohongshu.com/s/poster?bgimg=https%3A%2F%2Fsns-redskillhub-s1.xhscdn.com%2Fred_app_image%2F1040g4m8327biqgkr786g5pt8alh39abnvb7ro78%3Fsign%3D685a68d59c699a253fee144824ae31d9%26t%3D6cd2c17f&xhsshare=CopyLink&appuid=67a85562000000000d00a977&apptime=1794215426&deeplink=xhsdiscover%3A%2F%2FminiTool%2F6a85a63cf994f90015161f40%3Fsource%3Dh5%26page_key%3D28%26xhsMpScreenMode%3Dfull%26share_id%3D987e0667660b4ee9ae392ab812f24df5%26share_channel%3Dcopy_link',
    },
    {
      id: 'receipt-photo',
      index: '02',
      title: '票据与照片组合工具',
      lead: '探索票据版式与个人照片的组合呈现',
      projectId: 'thermal-receipt-printer',
      video: '/assets/aistudio/tool-collection/02_x264.mp4',
      board: {
        items: [
          '/assets/aistudio/tool-collection/receipt-1.webp',
          '/assets/aistudio/tool-collection/receipt-2.webp',
          '/assets/aistudio/tool-collection/receipt-3.webp',
          '/assets/aistudio/tool-collection/receipt-4.webp',
          '/assets/aistudio/tool-collection/receipt-5.webp',
          '/assets/aistudio/tool-collection/receipt-6.webp',
        ],
      },
    },
    {
      id: 'player-photo',
      index: '03',
      title: '播放器与照片组合工具',
      lead: '图片cd+live图/视频展示',
      video: '/assets/aistudio/tool-collection/03_x264.mp4',
    },
    {
      id: 'heritage-pattern',
      index: '04',
      title: '古画纹样美化工具',
      lead: '探索传统纹样的视觉处理与效果表达',
      projectId: 'chinese-heritage-pattern',
      video: '/assets/aistudio/tool-collection/04_x264.mp4',
      site: 'https://www.xiaohongshu.com/s/poster?bgimg=https%3A%2F%2Fsns-redskillhub-s1.xhscdn.com%2Fred_app_image%2F1040g4m8327buh4dn78kg5pt8alh39abn3hn78pg%3Fsign%3D2a70746d8b71b7363e407194ad75202a%26t%3D6cd32166&xhsshare=CopyLink&appuid=67a85562000000000d00a977&apptime=1794239975&deeplink=xhsdiscover%3A%2F%2FminiTool%2F6aa2dc75a6dc190015b1959b%3Fsource%3Dh5%26page_key%3D28%26xhsMpScreenMode%3Dfull%26share_id%3D459ee29bc3a74afc80712635ec92a36d%26share_channel%3Dcopy_link',
      images: [
        '/assets/aistudio/tool-collection/heritage-1.webp',
        '/assets/aistudio/tool-collection/heritage-2.webp',
        '/assets/aistudio/tool-collection/heritage-3.webp',
        '/assets/aistudio/tool-collection/heritage-4.webp',
      ],
    },
  ],
};
