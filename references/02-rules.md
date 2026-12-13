# 02 · 修改规则

动手前的判断依据。冲突时以本文件的「红线」为准。

## 三档规则

| 改动类型 | 处理方式 | 落在哪 |
| --- | --- | --- |
| 文案、图片、视频、链接 | 直接改 | `src/content/chapters/*.ts` |
| 增删某个子项 | 直接改，保持结构 | 同文件 `sections` |
| 隐藏某一页 | 直接改 | `src/config/navigation.ts` → `hiddenChapters` |
| 调整页序 | 直接改 | 同文件 `chapterOrder` |
| 站点标题 / 邮箱 / 页脚 | 直接改 | `src/config/site.ts` |
| 功能开关 | 直接改 | `src/config/features.ts` |
| 新增一整页 | 先说明「导航会多一屏」，再改 | 新建章节文件 + `index.ts` 追加 |
| 主题色、字体、删页面里的某一栏 | **必须先确认** | `src/index.css` / `src/components` |
| 底层结构、路由、依赖 | 不做，说明原因 | — |

## 红线

- 不改 `src/components/**`、`src/index.css`、`src/App.tsx`、`src/main.tsx`
- 不改这些版式字段：`demoVideo`、`sections[i].video`、`videoPanel`、`videoWidth`、`videoScale`、`inlineList`、`showcase`、`videoRow`、`deviceGallery`
- 不改 `Chapter.id` 与 `section.id`（导航、锚点、搜索、`PROJECT_TO_CHAPTER` 都依赖）
- 不调换 `PROJECTS` 前三项（封面按下标取卡）
- 不重命名既有素材文件（代码按路径引用）
- 不为了「删一栏」而删字段：版式由字段推算，删字段通常让整页重排

## 版式是怎么算出来的

按顺序命中即停。判断完再决定改什么，就不会误删版面。

| 判据 | 版式 | 右列视频 | 底部横栏列表 |
| --- | --- | --- | --- |
| 有 `videoRow` | 横排视频页 | 无 | 无 |
| `showcase: true` | 三列（介绍 / 视频 / 列表） | 中列 | 无 |
| `inlineList: true` | 纵向手风琴 | 有视频才有 | 无 |
| `demoVideo` 或任一 `section.video` | 默认视频版式 | 有 | 有 |
| 以上都没有 | 手风琴版式 | 无 | 无 |

推论：`section.video` 是双职责字段——既是内容，也是「有没有右列与底部横栏」的开关。

## 五页对照

### 第1页 · 标题

![第1页](../docs/layouts/01-svga-tools.svg)

文件：`src/content/chapters/svga-tools.ts`

| 编号 | 区块 | 字段 |
| --- | --- | --- |
| 1 | 介绍区 | `title`、`titleNote`、`meta[]`、`coreValue`、`background` |
| 2 | 演示视频 | `demoVideo` |
| 3 | 子项列表 | `sections[]`；子项内可用 `beforeImage` / `afterImage`、`points[]`、`flow[]`、`github`、`site`、`lead` |

### 第2页 · 标题

![第2页](../docs/layouts/02-ai-gift.svg)

文件：`src/content/chapters/ai-gift.ts`

| 编号 | 区块 | 字段 |
| --- | --- | --- |
| 1 | 介绍区 | `title`、`meta[]`、`coreValue`、`background` |
| 2 | 子项视频 | `sections[i].video`（竖屏宽度由 `videoWidth` 决定，`videoScale` 裁边） |
| 3 | 子项列表 | `sections[]`；子项内可用 `flow[]` + `flow2[]`、`notes[]`、`gallery[]`、`deviceGallery`、`points[]` |

### 第3页 · 标题

![第3页](../docs/layouts/03-vibe-h5.svg)

文件：`src/content/chapters/vibe-h5.ts`

| 编号 | 区块 | 字段 |
| --- | --- | --- |
| 1 | 介绍区 | `title`、`meta[]`、`coreValue`、`background` |
| 2 | 子项列表 | `sections[]`，内嵌左列向下展开 |
| 3 | 视频区 | 固定取第一个带 `video` 的子项；`videoPanel: 'original'` |

### 第4页 · 标题

![第4页](../docs/layouts/04-creative-collection.svg)

文件：`src/content/chapters/creative-collection.ts`

| 编号 | 区块 | 字段 |
| --- | --- | --- |
| 1 | 介绍区 | `title`、`meta[]`、`coreValue`（本页无 `background`） |
| 2 | 展示位 | `sections[i].board.items[]` 或 `images[]` |
| 3 | 视频 | `sections[i].video`（3:4） |
| 4 | 工具列表 | `sections[]`；`site` 渲染为手绘 LINK |

### 第5页 · 标题

![第5页](../docs/layouts/05-aigc-works.svg)

文件：`src/content/chapters/aigc-works.ts`

| 编号 | 区块 | 字段 |
| --- | --- | --- |
| 1 | 标题 | `title`（本页忽略 `meta`、`coreValue`、`background`） |
| 2 | 视频横排 | `videoRow[]`，每项 `{ src, caption }`，`src: null` 渲染占位卡 |

## 封面与全局

- 三张散落照片、标题、简介、头像：`src/data/portfolioData.ts` 的 `PROJECTS[0..2]` 与 `DESIGNER_INFO`
- 封面的 5 条目录文案写死在 `src/components/ScatteredFolderHero.tsx`，属展示层，改它要确认
- 界面固定文案（背景、点击播放声音、LINK 等）：`src/content/ui-text.ts`

## 常见操作

**加一个子项**：复制同级对象，改 `id`（唯一）、`index`（顺序号）、`title`、`lead`，按需加 `video` / `points` / `flow`。

**加一整页**：新建 `src/content/chapters/<名字>.ts` 导出 `Chapter`，在 `index.ts` 的 `CHAPTERS` 里导入并追加，手填 `roman`、`number`、`tabLabel`、`tabActive`。

**调序 / 藏页**：`src/config/navigation.ts` 的 `chapterOrder` 与 `hiddenChapters`；隐藏后标签与键盘翻页自动少一屏。

**改站点信息**：`src/config/site.ts`；`index.html` 里的静态 title 只给爬虫看，建议同步。
