# CNCYY 个人作品集

以「实体文件夹 / 纸质档案」为视觉概念的个人作品集：封面散落的作品卡与硫酸纸简介、侧边手绘索引标签、逐屏吸附滚动，以及五个作品大页。

## 复制这段话给 AI，开始做你的作品集

把整个仓库目录交给支持读文件的 AI 编程工具（Trae、Cursor、Claude Code 等），再复制下面这段作为开场白：

```text
我在用一份「Folder Portfolio」作品集模板。请先完整读完根目录的 SKILL.md，再按里面的指引帮我改，不要凭猜测直接动手。

1. 先判断我要做的是「从零创建」还是「直接修改」；拿不准就先用一句话问我。
2. 我不懂代码：每处改动请用大白话说明改的是什么、在哪个页面看得到，不要只丢文件名。
3. 动手前先给我一份清单确认——要改哪几页、换哪些图或视频、文案往哪个方向调。
4. 只能改 src/content/、src/config/、src/data/、public/assets/ 这四处；src/components 的版式与动效不要动。
5. 我的经历、项目、数据、链接一律由我提供，不要替我编；暂时没有的地方留占位并标注 TODO。
6. 每轮改完告诉我改了哪些文件、怎么预览（npm run dev），然后问我要不要继续下一处。

现在先问我：我是做什么方向的、手上有哪几个项目、有没有现成的图和视频。
```

## 技术栈

React 19 · TypeScript · Vite · Tailwind CSS v4 · Motion · lucide-react

## 本地运行

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # 产物输出到 dist/
npm run lint     # 类型检查
```

## 目录结构

```text
src/
  content/          内容层：作品文案、图片/视频路径、界面文案
    chapters/       一章一文件，对应五个大页
    ui-text.ts      界面上固定的提示文案
  config/           配置层：站点信息、页面顺序与显隐、功能开关
  components/       展示层：版式与动效（调整内容时不需要改）
  data/             封面与搜索用的作品档案、个人信息
  assets/           随构建打包的贴纸与卡套图
public/assets/      按路径直接引用的图片与视频
docs/               项目背景素材（不参与构建）
```

## 改内容

| 想改什么 | 改哪里 |
| --- | --- |
| 某一页的文案、图片、视频、链接 | `src/content/chapters/<页面>.ts` |
| 界面固定文案（如「背景」「点击播放声音」） | `src/content/ui-text.ts` |
| 站点标题、描述、邮箱、页脚署名 | `src/config/site.ts` |
| 页面顺序、隐藏某一页、侧边标签名 | `src/config/navigation.ts` |
| 关掉加载遮罩 / 点击涂鸦 / 视差 / 搜索 | `src/config/features.ts` |
| 封面作品卡、个人信息 | `src/data/portfolioData.ts` |

`src/components` 属于展示层，改动会影响版式与动效，仅调整内容时不必触碰。

## 素材

- `public/assets/aistudio/`：作品图与演示视频，代码中以 `/assets/aistudio/...` 引用
- `public/assets/aigc/`：AIGC 页的竖屏视频
- `src/assets/`：贴纸、卡套等随构建哈希命名的图片

新增素材直接放入对应目录，并在章节文件里写上同样的路径即可。

## 交给 AI 改

根目录的 [SKILL.md](SKILL.md) 是入口：先判断「从零创建」还是「直接修改」，再按需读 `references/` 下的四份细则——新手引导、内容采集、修改规则、修改验证。

`docs/layouts/` 里是六张版式蓝图（SVG），只标区块编号、区块名与尺寸要求，不含示例文案；可以用浏览器打开，也可以拿来和 AI 对话：「改第2页的 3 号区块」。

用法：把仓库连同 SKILL.md 一起交给 AI，开场白直接用开头那段「复制这段话给 AI」。

## 许可

代码以 [MIT](LICENSE) 协议开源：可自由使用、修改与再发布，保留版权声明即可。

作品内容不随 MIT 授权。`public/assets/`、`src/assets/`、`docs/` 中的图片、视频与文字为作者本人作品，版权保留，仅授权在本作品集中展示；如需另作他用请先联系作者。

`src/components/GiftAccordion.tsx` 的交互实现移植自 bencho.dev 的 ImageAccordion（MIT），该部分版权归原作者。

