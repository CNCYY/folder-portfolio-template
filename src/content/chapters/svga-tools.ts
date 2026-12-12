import type { Chapter } from './types';

/** 第 1 页：定制物料工具（SVGA 自动化工具） */
export const svgaToolsChapter: Chapter = {
  id: 'svga-tools',
  roman: 'I',
  number: '01',
  title: '定制物料工具',
  tabLabel: '物料工具',
  tabActive: 'SVGA TOOL',
  group: 'tools',
  demoVideo: '/assets/aistudio/svga_demo_x264.mp4',
  coreValue:
    '将原本需要借助专业设计软件完成的物料修改操作，封装为更直接、低门槛的可视化操作流程，减少对设计排期的依赖。',
  background:
    'SVGA 文件的改动（适配用户名、头像等）需经设计排期，供不应求下小需求常需等待 3+ 工作日，修改后还常出现卡顿或像素变差等问题。因此独立构思并开发出工具，让运营活动组掌握主动权，实现自行修改、导出与上机测试闭环。',
  titleNote: 'Vibe Coding 产物',
  meta: [
    { label: '项目类型', value: '内部效率工具' },
    { label: '服务对象', value: '活动运营人员' },
    { label: '个人负责', value: '需求分析、方案设计、功能定义、开发与交付' },
  ],
  sections: [
    {
      id: 'key-injector',
      index: '01',
      title: 'SVGA Key Injector',
      lead: '为缺少适配图层的素材新增图层，使其具备适配用户名或头像的能力',
      projectId: 'svga-automation-tools',
      beforeImage: '/assets/aistudio/svga_ki_before.webp',
      afterImage: '/assets/aistudio/svga_ki_after.webp',
      github: 'https://github.com/CNCYY/svga-tool.git',
      site: 'https://svga-tool.pages.dev/',
      points: [
        {
          label: '底层逻辑',
          text: '指定命名的图层作为接口，使得客户端能够定位并渲染用户名/图片到对应位置',
        },
      ],
      flow: [
        '导入 SVGA',
        '解析图层并预览',
        '框选位置 / 调整尺寸',
        '设置图层名称与内容',
        '导出新文件',
      ],
    },
    {
      id: 'layer-master',
      index: '02',
      title: 'SVGA Layer Master',
      lead: '对已有物料的图层名称或内容进行调整：重命名、删除、替换。',
      projectId: 'svga-automation-tools',
      beforeImage: '/assets/aistudio/svga_lm_before.webp',
      afterImage: '/assets/aistudio/svga_lm_after.webp',
      github: 'https://github.com/CNCYY/svga-layertool.git',
      site: 'https://svga-layertool.pages.dev/',
      points: [
        {
          label: '底层逻辑',
          text: '在不改变文件结构的情况下，将原有 SVGA 素材图层进行删减替换，再通过打包封装为有效文件。',
        },
      ],
      flow: ['导入并解析图层', '删除 / 替换 / 重命名', '重新打包导出'],
    },
    {
      id: 'metrics',
      index: '03',
      title: '数据与使用跟踪',
      lead: '提需量 -65% · 近月 1 万次请求',
      points: [
        {
          label: '使用结果',
          text: '支持部分素材修改需求由运营自主处理，降低对设计排期的依赖，为素材的修改与复用提供新的处理方式。',
        },
        {
          label: '效率数据',
          text: '提需量环比推广前缩减 65%，单一需求节省 1-2 天工时，在斋月大活动高峰期能承接海量定制物料需求。',
        },
        {
          label: '请求量',
          text: '两款工具近一个月累计约 1 万次请求，日均约 300 次请求。',
        },
      ],
      notes: [
        '一次文件加载会计为一次请求',
        '该指标不等同于独立用户数、完成任务数或实际节省工时',
        '数据来源：Cloudflare',
      ],
    },
  ],
};
