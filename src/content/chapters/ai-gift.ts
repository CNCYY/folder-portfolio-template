import type { Chapter } from './types';

/** 第 2 页：AI 生成礼物 */
export const aiGiftChapter: Chapter = {
  id: 'ai-gift',
  roman: 'II',
  number: '02',
  title: 'AI 生成礼物',
  tabLabel: 'AI 礼物',
  tabActive: 'AI GIFT',
  group: 'tools',
  coreValue:
    '围绕斋月主题运营场景，探索将 AI 图像生成能力与平台消费场景结合。用户可以通过关键词生成礼物候选图，选择喜欢的结果并付费上架，供平台其他用户赠送。',
  background:
    '斋月持续时间较长，需要通过连续的新活动维持用户参与，但研发资源有限，无法承接多个传统短期活动的开发。AI 图像生成则提供了另一种内容供给方式：让用户参与生成内容，并将结果与平台现有的虚拟礼物体系结合。',
  meta: [
    { label: '项目类型', value: 'AI 应用探索 / 社交互动玩法' },
    { label: '业务场景', value: '斋月主题活动' },
    { label: '个人角色', value: '方案提出、玩法构思、交互原型、工作流设计与落地推进' },
  ],
  sections: [
    {
      id: 'user-side',
      index: '01',
      title: '用户侧',
      lead: '选择或自行输入关键词，生成礼物图片，选择图片上架为可被送出的虚拟礼物',
      projectId: 'ai-gift-generator',
      video: '/assets/aistudio/gift_user_demo_x264.mp4',
      videoWidth: 'w-2/5',
      // 面板统一 16:9（高约 280px），放大 2.5% ≈ 上下各裁 ~3.5px 黑线
      videoScale: 'scale-[1.025]',
      notes: [
        '预设关键词降低输入门槛',
        '主题关键词增强生成结果与斋月场景的关联',
        '多图候选让用户有选择空间',
      ],
    },
    {
      id: 'workflow',
      index: '02',
      title: 'AI实现及后端上架',
      lead: '工作流逻辑',
      projectId: 'ai-gift-generator',
      video: '/assets/aistudio/gift_flow_demo_x264.mp4',
      flow: ['用户输入', '提示词优化', '图像生成', '背景去除', '礼物图片输出'],
      flowLabel: 'AI 工作流',
      flow2: ['生成工作流', 'API 封装', '返回礼物名称与图片字段', '后端数据入库', '完成礼物上架'],
      flow2Label: '后端上架',
      notes: [
        '对用户输入进行结构化处理，约束生成主题、纯黑背景与主体呈现方式，并设置敏感词处理规则',
        '对生成结果进行背景去除，获得适用于礼物素材展示的图像',
        '输出图片及相关信息，为后续的礼物上架流程提供字段',
      ],
    },
    {
      id: 'outcome',
      index: '03',
      title: '数据与使用跟踪',
      lead: '建立礼物上架的业务流程',
      gallery: [
        '/assets/aistudio/gift-gallery/g1.webp',
        '/assets/aistudio/gift-gallery/g2.webp',
        '/assets/aistudio/gift-gallery/g3.webp',
        '/assets/aistudio/gift-gallery/g4.webp',
        '/assets/aistudio/gift-gallery/g5.webp',
        '/assets/aistudio/gift-gallery/g6.webp',
        '/assets/aistudio/gift-gallery/g7.webp',
        '/assets/aistudio/gift-gallery/g8.webp',
        '/assets/aistudio/gift-gallery/g9.webp',
      ],
      deviceGallery: true,
      points: [
        {
          label: '结果与沉淀',
          text: '实现了 AI 图像生成在语音社交产品中的实际应用，建立礼物上架的业务流程，为后续定制礼物自动化流程提供实践基础。',
        },
      ],
    },
  ],
};
