/**
 * 大页（章节）的数据结构。
 * 字段决定这一页怎么排版：demoVideo / inlineList / showcase / videoRow 会切换版式分支，
 * 增删字段前先确认展示层（src/components）是否依赖它。
 */
export type ChapterGroup = 'tools' | 'interaction';

export interface ChapterSection {
  id: string;
  index: string;
  title: string;
  /** 一句话概括，按钮行右侧小字 */
  lead?: string;
  /** 核心功能 / 底层逻辑 / 操作流程 等分点；label 缺省时只渲染正文 */
  points?: { label?: string; text: string }[];
  /** 小标签，解释设计意图 */
  notes?: string[];
  /** 配图，缺省则渲染占位卡 */
  media?: string;
  mediaCaption?: string;
  /** 前后对比图；两者都配置时内容面板右侧渲染对比滑块 */
  beforeImage?: string;
  afterImage?: string;
  /** 流程胶囊 */
  flow?: string[];
  /** 流程胶囊小标签 */
  flowLabel?: string;
  /** 第二组流程胶囊（渲染在 flow 下方） */
  flow2?: string[];
  flow2Label?: string;
  /** GitHub 仓库链接，渲染在内容面板左上角 */
  github?: string;
  /** 在线体验链接，渲染在 GitHub 右侧 */
  site?: string;
  /** 子项演示视频，配置后右侧视频随选中子项切换（也可填图片路径，渲染为静态封面） */
  video?: string;
  /** 视频宽度类（不配置默认 w-full） */
  videoWidth?: string;
  /** 视频缩放类，用于竖屏视频裁掉画面边缘黑线（不配置默认不缩放） */
  videoScale?: string;
  /** 图片廊（横向滚动），配置后该子项右侧展示 Gallery */
  gallery?: string[];
  /** gallery 渲染为真机竖向手风琴（GiftAccordion，含氛围光效） */
  deviceGallery?: boolean;
  /** showcase 布局：选中该子项时左下角展示的图片轮播素材 */
  images?: string[];
  /** showcase 布局：选中该子项时左下角展示的错落小票 */
  board?: { items: string[] };
  /** 关联既有项目，用于「展开完整档案」 */
  projectId?: string;
}

export interface Chapter {
  id: string;
  roman: string;
  number: string;
  title: string;
  tabLabel: string;
  tabActive: string;
  group: ChapterGroup;
  /** 右侧演示视频；配置后大页布局变为：左上介绍 + 左下子项列表 + 右侧视频
   *  也可以填图片路径（如 /assets/placeholder/cover-16x9.svg），此时渲染为静态封面 */
  demoVideo?: string;
  /** 视频面板样式：unified = 16:9 满宽统一面板（默认，切换子项尺寸恒定）；
      original = 保持视频原始尺寸（videoWidth 决定宽度），适合内容较少的页面 */
  videoPanel?: 'unified' | 'original';
  /** 子项列表内嵌左列（介绍下方）、内容在列表项下方向下展开；默认选中首个子项 */
  inlineList?: boolean;
  /** 画廊式三列布局：左列介绍+图片轮播、中列视频、右列列表导航 */
  showcase?: boolean;
  /** 纯视频横排页：只渲染标题与横向排列的 9:16 视频；src 为 null 时渲染占位卡，
      填图片路径时渲染为静态封面 */
  videoRow?: { src: string | null; caption?: string }[];
  coreValue: string;
  /** 介绍区背景段落（未配置则不渲染该段落） */
  background?: string;
  /** 标题旁备注（仅个别大页配置） */
  titleNote?: string;
  meta: { label: string; value: string }[];
  sections: ChapterSection[];
}
