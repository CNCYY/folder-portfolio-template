# 个人作品集模板 · Folder Portfolio

以「实体文件夹 / 纸质档案」为视觉概念的个人作品集模板：封面散落的作品卡与硫酸纸简介、侧边手绘索引标签、逐屏吸附滚动，以及五个作品大页。

仓库里的姓名、简介、邮箱、项目文案与数据都是示例占位，替换成你自己的内容即可。

## 复制这段话给 AI，开始做你的作品集

把下面这段直接发给你用的 AI（Trae、Cursor、Claude Code 等），它不认识这个仓库也没关系——地址已经在里面：

```text
我要用这个作品集模板做自己的作品集，仓库地址：
https://github.com/CNCYY/folder-portfolio-template.git

请先做三件事：
1. 如果当前目录还没有这份代码，就把它克隆下来（git clone 上面的地址）；已经有代码就直接跳过克隆，执行 npm install。
2. 读一遍根目录的 README.md、SKILL.md 和 CONTENT.md，按里面的约定办，不要凭猜测直接动手。
3. 由你直接执行 npm run dev 把项目跑起来，并帮我在浏览器打开本地预览页（默认 http://localhost:3000 ，端口被占用就用它实际给出的地址），确认首页能正常显示后再来问我。这一步不需要我手动操作。

然后按 CONTENT.md 的顺序问我，一次只问一步，我答完再进下一步。

第一步 · 基本信息
问我：名字、邮箱、自我介绍（顺带问我的方向和年限）、个人照片（首页头像和页脚资料卡共用一张，也可以给两张）。

第二步 · 正文页内容
让我按这个格式逐页给内容：项目背景 / 个人贡献 / 方案逻辑 / 图片/视频证据 / 结果验证。
没有的段我会写「无」或者留空，你不要补写、不要编数据，只把我说的记进 CONTENT.md，再整理成模板需要的结构。

第三步 · 组件确认
只问两个：解释卡片（要的话需要一组「术语 + 一句解释」）、对比组件（要的话需要改前、改后两张同尺寸图）。各问「要 / 不要 / 想改样式」，不要就跳过。

通用规则：
1. 我不懂代码，每处改动请用大白话说明改的是什么、在哪一页看得到，不要只丢文件名。
2. 动手前先给我一份改动清单，我确认后再改；每轮改完刷新你已经打开的预览页给我看，用大白话说清改了什么，然后问我要不要继续下一处。
3. 只能改 src/content/、src/config/、src/data/、public/assets/ 这四处；src/components 的版式与动效不要动。
4. 我的经历、项目、数据、链接一律以我提供的为准；写「无数据」的地方就真的不显示数据，不要摆空图表。
```

如果 AI 不能联网克隆，可以手动下载，步骤只有三步：

1. 打开仓库主页 https://github.com/CNCYY/folder-portfolio-template ，点绿色的 **Code** 按钮 → **Download ZIP**（也可以直接下 [压缩包](https://github.com/CNCYY/folder-portfolio-template/archive/refs/heads/main.zip)）。
2. 把下载到的 zip 解压到本地任意文件夹，例如桌面。
3. 在 AI 工具里选「打开文件夹 / Open Folder」，选解压出来的 `folder-portfolio-template-main`，再把上面那段提示词发过去。这时它会跳过克隆，直接装依赖、跑起来。

小提示：需要先装好 Node.js 18 或更高版本（nodejs.org 下 LTS 版即可）；装完在终端输入 `node -v` 能看到版本号就说明可以了。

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

- `public/assets/placeholder/`：全部占位素材，代码以 `/assets/placeholder/...` 引用
  - 图片是 SVG 占位图（按比例命名，如 `image-16x9.svg`、`hero-01.svg`）
  - 视频位用的是带播放圆标的封面图：`cover-16x9.svg` / `cover-9x16.svg` / `cover-3x4.svg`。视频字段填图片路径时会渲染成静态封面，不播放、不显示进度条；等你剪好视频，把路径换成 `.mp4` 即可自动切回播放
- `src/assets/`：贴纸、挂绳、加载插画等随构建哈希命名的设计素材

页脚的「Contact me」卡套分两层：外层透明塑料壳是 `src/assets/badge-shell.webp`，内层紫色卡片由 `src/App.tsx` 的 `ContactCardBadge` 用 SVG 画。卡片配色改 `src/config/site.ts` 的 `badge`（渐变起止色、描边、标题与条纹色），文案与照片框位置改那段 SVG。

替换方式：把你的图片视频放进 `public/assets/`（建议新建 `public/assets/your-works/`），再在章节文件里把路径改成 `/assets/your-works/xxx.jpg`。图片建议保持原比例，视频保持竖屏或横屏方向，版式不会变。

## 交给 AI 改

根目录的 [SKILL.md](SKILL.md) 是入口，[CONTENT.md](CONTENT.md) 是要填的内容模板；SKILL.md 之后按需读 `references/` 下的四份细则——新手引导、内容采集、修改规则、修改验证。

`docs/layouts/` 里是六张版式蓝图（SVG），只标区块编号、区块名与尺寸要求，不含示例文案；可以用浏览器打开，也可以拿来和 AI 对话：「改第2页的 3 号区块」。

用法：把仓库连同 SKILL.md 一起交给 AI，开场白直接用开头那段「复制这段话给 AI」。

## 许可

代码以 [MIT](LICENSE) 协议开源：可自由使用、修改与再发布，保留版权声明即可。

作品内容不随 MIT 授权。`src/assets/` 与 `docs/` 中的贴纸、插画、版式蓝图与背景文字为作者本人作品，版权保留，仅授权在本作品集中展示；`public/assets/placeholder/` 下的占位图与占位视频是模板自带的占位素材，可自由替换或删除。

`src/components/GiftAccordion.tsx` 的交互实现移植自 bencho.dev 的 ImageAccordion（MIT），该部分版权归原作者。

