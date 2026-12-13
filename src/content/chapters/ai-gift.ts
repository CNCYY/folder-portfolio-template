import type { Chapter } from './types';

/**
 * 第 2 页：AI 生成礼物（示例项目）
 * 版式：子项视频由 sections[i].video 决定，videoWidth / videoScale 控制竖屏尺寸与裁边。
 * 素材是占位文件，换成你自己的视频时保持竖屏比例即可沿用现有样式。
 */
export const aiGiftChapter: Chapter = {
  id: 'ai-gift',
  roman: 'II',
  number: '02',
  title: 'AI 生成礼物',
  tabLabel: 'AI 礼物',
  tabActive: 'AI GIFT',
  group: 'tools',
  coreValue:
    '把 AI 图像生成接进已有的礼物消费场景：用户用关键词生成候选图，选中的图付费上架，供其他人赠送。',
  background:
    '活动周期长、需要连续的新内容维持参与，但研发排期有限，很难承接多个短期活动。AI 生成提供了另一种内容供给方式：让用户参与产出内容，再把结果接回既有的礼物体系。',
  meta: [
    { label: '项目类型', value: 'AI 应用探索 / 社交玩法' },
    { label: '业务场景', value: '节日主题活动' },
    { label: '个人角色', value: '方案提出、玩法构思、交互原型、工作流设计与推进' },
  ],
  sections: [
    {
      id: 'user-side',
      index: '01',
      title: '用户侧',
      lead: '选择或自行输入关键词，生成礼物图片，选中后上架为可被送出的虚拟礼物',
      projectId: 'ai-gift-generator',
      video: '/assets/placeholder/cover-9x16.svg',
      videoWidth: 'w-2/5',
      // 面板统一 16:9（高约 280px），放大 2.5% ≈ 上下各裁 ~3.5px 黑线
      videoScale: 'scale-[1.025]',
      notes: [
        '预设关键词降低输入门槛',
        '主题关键词让生成结果更贴合场景',
        '多张候选给用户选择空间',
      ],
    },
    {
      id: 'workflow',
      index: '02',
      title: 'AI 实现及后端上架',
      lead: '工作流逻辑',
      projectId: 'ai-gift-generator',
      video: '/assets/placeholder/cover-16x9.svg',
      flow: ['用户输入', '提示词优化', '图像生成', '背景去除', '礼物图片输出'],
      flowLabel: 'AI 工作流',
      flow2: ['生成工作流', 'API 封装', '返回礼物名称与图片字段', '后端数据入库', '完成礼物上架'],
      flow2Label: '后端上架',
      notes: [
        '对用户输入做结构化处理，约束生成主题、纯黑背景与主体呈现，并设置敏感词规则',
        '对生成结果做背景去除，得到适合礼物素材展示的图像',
        '输出图片与相关字段，交给后续的上架流程',
      ],
    },
    {
      id: 'outcome',
      index: '03',
      title: '结果与展示',
      lead: '示例：跑通从生成到上架的完整流程',
      gallery: [
        '/assets/placeholder/gift-01.svg',
        '/assets/placeholder/gift-02.svg',
        '/assets/placeholder/gift-03.svg',
        '/assets/placeholder/gift-04.svg',
        '/assets/placeholder/gift-05.svg',
        '/assets/placeholder/gift-06.svg',
        '/assets/placeholder/gift-07.svg',
        '/assets/placeholder/gift-08.svg',
        '/assets/placeholder/gift-09.svg',
      ],
      deviceGallery: true,
      points: [
        {
          label: '结果与沉淀',
          text: '示例：说明这套流程最终跑到了哪一步，为后续哪类工作打了底。',
        },
      ],
    },
  ],
};
