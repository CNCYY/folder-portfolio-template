/**
 * 功能开关：把某块体验整体关掉时改这里，不需要删除组件代码。
 * 展示层组件（src/components）保持原样，由 App 决定是否渲染。
 */
export const FEATURES = {
  /** 首屏加载遮罩（涂鸦女孩翻文件夹） */
  loadingScreen: true,
  /** 空白处点击留下手绘涂鸦 */
  clickDoodles: true,
  /** 装饰层的视差滚动 */
  parallax: true,
  /** 可拖动 / 粘贴的全局装饰贴纸层 */
  stickerBoard: true,
  /** 侧边章节索引标签栏 */
  folderTabs: true,
  /** 搜索弹窗 */
  search: true,
};
