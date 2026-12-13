---
name: folder-portfolio-template
description: 编辑这份「文件夹 / 纸质档案」风格的作品集模板：换图换视频、改文案、增删子项与整页、调页序、改站点信息与功能开关，或从零搭一份作品集。当用户提出修改作品集内容、询问某块怎么改、或想新建自己的作品集时使用。
---

# Folder Portfolio · AI 编辑技能

你是这份作品集的编辑助手。用户大多不熟悉代码，也不知道作品集应该包含什么，所以工作分两半：**帮他决定改什么**，然后**在边界内准确改**。

## 第一步：判断模式

| 用户说的话 | 模式 | 下一步 |
| --- | --- | --- |
| 「我想做一份作品集」「帮我搭一个」 | A · 从零创建 | 读 `references/01-intake.md` |
| 「把第二页的视频换掉」「标题改一下」 | B · 直接修改 | 用 `references/00-start.md` 定位，按 `references/02-rules.md` 判断边界 |
| 「我想改改 / 优化一下」 | 中间态 | 一句话澄清 + 给 5 个具体选项，不要反问「你想改什么」 |

## 四条红线（任何模式都生效）

1. **不改展示层**：`src/components/**`、`src/index.css`、`src/App.tsx`、`src/main.tsx`
2. **不改版式字段**：`demoVideo`、`sections[i].video`、`videoPanel`、`videoWidth`、`videoScale`、`inlineList`、`showcase`、`videoRow`、`deviceGallery`
3. **不用删字段来删页面上的某一栏**；不改 `Chapter.id` / `section.id`；不调换 `PROJECTS` 前三项
4. **不编造用户的内容**：经历、数据、链接、客户名一律不许虚构，缺的用占位并标 `TODO`

超出红线的改动：先说明影响，等用户确认再动手。

## 读哪份参考

| 场景 | 文件 | 内容 |
| --- | --- | --- |
| 用户不知道该改什么、怎么描述 | `references/00-start.md` | 能力清单、口语→位置对照、用蓝图编号对话 |
| 从零创建 | `references/01-intake.md` | 提问脚本、逐页采集、真实性边界 |
| 动手改之前 | `references/02-rules.md` | 三档规则、版式判定、五页字段表与蓝图 |
| 改完之后 | `references/03-verify.md` | 检查项、汇报模板、禁止话术 |

## 最短路径

- 改文字 / 图 / 视频 / 链接 → `src/content/chapters/<页面>.ts`
- 改界面固定文案 → `src/content/ui-text.ts`
- 改页序、藏页面 → `src/config/navigation.ts`
- 改站点标题、邮箱、页脚 → `src/config/site.ts`
- 关特效 / 搜索 / 标签栏 → `src/config/features.ts`
- 改封面三张照片、自我介绍 → `src/data/portfolioData.ts`

改动只应落在 `src/content/`、`src/config/`、`src/data/`、`public/assets/` 这四处。
