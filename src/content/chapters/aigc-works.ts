import type { Chapter } from './types';

/** 第 5 页：一些 AIGC 产出（横向 9:16 视频，src 为 null 时渲染占位卡） */
export const aigcWorksChapter: Chapter = {
  id: 'aigc-works',
  roman: 'V',
  number: '05',
  title: '一些AIGC产出',
  tabLabel: 'AIGC 产出',
  tabActive: 'AIGC WORKS',
  group: 'interaction',
  coreValue: '',
  meta: [],
  videoRow: [
    { src: '/assets/aigc/01.mp4', caption: '异域女王' },
    { src: '/assets/aigc/02.mp4', caption: '我们是冠军' },
    { src: '/assets/aigc/03.mp4', caption: '勋章爵士' },
    { src: '/assets/aigc/04.mp4', caption: '浪漫晚宴' },
  ],
  sections: [],
};
