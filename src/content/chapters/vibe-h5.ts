import type { Chapter } from './types';

/** 第 3 页：vibe coding H5 页面 */
export const vibeH5Chapter: Chapter = {
  id: 'vibe-h5',
  roman: 'III',
  number: '03',
  title: 'vibe coding H5 页面',
  tabLabel: 'H5 活动',
  videoPanel: 'original',
  tabActive: 'VIBE H5',
  group: 'tools',
  inlineList: true,
  coreValue: '资源受限情况下，利用 vibe coding 将活动创意设计快速落地。',
  background:
    '年前紧急上线新项目推广活动，设计资源已排满，需要尽可能减少研发资源投入。希望通过轻量 H5 活动实现用户参与和内容传播。',
  meta: [
    { label: '项目类型', value: 'AI 应用探索 / 社交互动玩法' },
    { label: '业务场景', value: '斋月主题活动' },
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
      video: '/assets/aistudio/h5_flow_demo_x264.mp4',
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
          text: '成功实现运营自主生成简单可交互H5活动页并成功落地，为部门协作提供新思路。',
        },
      ],
    },
  ],
};
