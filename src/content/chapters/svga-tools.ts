import type { Chapter } from './types';

/**
 * 第 1 页：定制物料工具（示例项目）
 * 版式：左上介绍 + 左下子项列表 + 右侧演示视频。
 * 换成你的项目时，只改文字与图片/视频路径，不要删 demoVideo（它决定这一页的版式）。
 * 素材可换成你自己的文件，先放进 public/assets/ 再改这里的路径。
 */
export const svgaToolsChapter: Chapter = {
  id: 'svga-tools',
  roman: 'I',
  number: '01',
  title: '定制物料工具',
  tabLabel: '物料工具',
  tabActive: 'MATERIAL TOOL',
  group: 'tools',
  demoVideo: '/assets/placeholder/cover-16x9.svg',
  coreValue:
    '把原本依赖专业软件、需要排期的重复修改，封装成低门槛的可视化流程，减少等待与往返沟通。',
  background:
    'SVGA 文件是活动里常用的动效素材，适配用户名、头像这类小改动通常要走设计排期，等上几天；改完还可能出现卡顿或画面失真。于是把它做成可视化工具，让需求方自己完成修改、导出与上机测试。',
  titleNote: '示例项目',
  meta: [
    { label: '项目类型', value: '内部效率工具' },
    { label: '服务对象', value: '运营 / 内容同学' },
    { label: '个人负责', value: '需求分析、方案设计、功能定义、开发与交付' },
  ],
  sections: [
    {
      id: 'key-injector',
      index: '01',
      title: '图层注入工具',
      lead: '给缺少适配图层的素材新增图层，让它能承载用户名或头像',
      projectId: 'svga-automation-tools',
      beforeImage: '/assets/placeholder/before-4x3.svg',
      afterImage: '/assets/placeholder/after-4x3.svg',
      // TODO 有仓库或在线地址时再放开下面两行
      // github: 'https://github.com/yourname/repo',
      // site: 'https://your-demo.example.com/',
      points: [
        {
          label: '底层逻辑',
          text: '按约定命名图层作为接口，客户端即可定位并渲染用户名 / 图片到对应位置。',
        },
      ],
      flow: ['导入文件', '解析图层并预览', '框选位置 / 调整尺寸', '设置图层名称与内容', '导出新文件'],
    },
    {
      id: 'layer-master',
      index: '02',
      title: '图层管理工具',
      lead: '对已有物料的图层做重命名、删除或内容替换',
      projectId: 'svga-automation-tools',
      beforeImage: '/assets/placeholder/before-4x3.svg',
      afterImage: '/assets/placeholder/after-4x3.svg',
      // TODO 同上
      // github: 'https://github.com/yourname/repo',
      // site: 'https://your-demo.example.com/',
      points: [
        {
          label: '底层逻辑',
          text: '不改变文件结构，只对原有图层做删减与替换，再重新打包成有效文件。',
        },
      ],
      flow: ['导入并解析图层', '删除 / 替换 / 重命名', '重新打包导出'],
    },
    {
      id: 'metrics',
      index: '03',
      title: '数据与使用跟踪',
      lead: '示例：提需量 -XX% · 近月 XX 次请求',
      points: [
        {
          label: '使用结果',
          text: '示例：说明这类修改需求是否真的被需求方自己消化，替代了多少排期。',
        },
        {
          label: '效率数据',
          text: '示例：填真实数据，例如「单个需求节省 X 天」「高峰期承接 X 个定制物料」。',
        },
        {
          label: '请求量',
          text: '示例：两款工具近一个月累计约 XX 次请求，日均约 XX 次。',
        },
      ],
      notes: [
        '一次文件加载计为一次请求',
        '该指标不等同于独立用户数、完成任务数或实际节省工时',
        '数据来源：统计后台',
      ],
    },
  ],
};
