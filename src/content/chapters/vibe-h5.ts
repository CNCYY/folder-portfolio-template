import type { Chapter } from './types';

/**
 * 第 3 页：H5 活动页（示例项目）
 * 版式：inlineList（子项在左列向下展开）+ videoPanel: 'original'（视频保持原始尺寸）。
 */
export const vibeH5Chapter: Chapter = {
  id: 'vibe-h5',
  roman: 'III',
  number: '03',
  title: 'H5 活动页',
  tabLabel: 'H5 活动',
  videoPanel: 'original',
  tabActive: 'H5 PAGE',
  group: 'tools',
  inlineList: true,
  coreValue: '资源紧张的情况下，用 AI 辅助把活动创意快速做成可上线的页面。',
  background:
    '临时立项的推广活动，设计资源已经排满，研发也只能给很少的工时。希望能用一个轻量的 H5 完成参与和传播，于是自己把玩法、视觉和页面一起做了出来。',
  meta: [
    { label: '项目类型', value: 'AI 应用探索 / 活动落地' },
    { label: '业务场景', value: '短期推广活动' },
    { label: '个人角色', value: '玩法构思、原型交互、视觉素材与页面设计' },
  ],
  sections: [
    {
      id: 'h5-flow',
      index: '01',
      title: '玩法流程',
      flow: [
        '文案输入与预设选项',
        '用户照片上传',
        '模板随机抽取',
        '图片与文字填充',
        '生成卡片并保存图片',
      ],
      video: '/assets/placeholder/cover-9x16.svg',
      videoWidth: 'w-2/5',
      // 视频高约 470px（原始尺寸面板），放大 4.5% ≈ 上下各裁掉 10px
      videoScale: 'scale-[1.045]',
    },
    {
      id: 'h5-metrics',
      index: '02',
      title: '数据与使用跟踪',
      points: [
        {
          text: '示例：说明这个页面最终跑成了什么样，参与量如何，给后续协作留下什么经验。',
        },
      ],
    },
  ],
};
