# 03 · 修改验证

改完不能只说「已经改好了」。按下面四步检查，再按模板汇报。

## 检查

**1. 类型与构建**

```bash
npm run lint
```

不通过就不要继续，先修类型错误。

**2. 素材路径真实存在**

取改动里新写的每个 `/assets/...` 路径，逐个确认文件在磁盘上：

```powershell
Test-Path 'public/assets/placeholder/你的文件.webp'
```

返回 `False` 就是路径写错了。页面上不会报错，只会显示空白。

**3. 改动没有越界**

```bash
git diff --stat
```

只应出现 `src/content/`、`src/config/`、`src/data/`、`public/assets/` 下的文件。出现 `src/components/`、`index.css`、`App.tsx` 就是越界，要回退并说明。

**4. 对应到页面**

确认改动落在哪一页、哪一个区块（用 `docs/layouts/` 的编号说），以及是否翻转了版式：

- 改的是文字或素材路径 → 版式不变
- 动了 `video`、`demoVideo`、`showcase`、`inlineList`、`videoRow` → 版式可能重排，必须说明

## 汇报模板

固定三段，缺一段都不算完成：

> **改了什么**：`src/content/chapters/ai-gift.ts` 的 `sections[1].video` 换成 `/assets/placeholder/new.mp4`。
> **影响哪里**：第2页的 2 号区块（子项视频），选中「AI实现及后端上架」时生效；版式未变。
> **怎么自己看**：`npm run dev` → 打开 `http://localhost:3000` → 滚到第2页 → 点第二个子项。

如果有多处改动，按文件分组列，不要合并成一句「已更新多个页面」。

## 禁止

- 只回复「已修改完成 / 已更新」，不给文件、字段、页面位置
- 声称「已检查移动端」「已确认显示正常」——这台机器上没有浏览器验证环境，只能用命令检查，显示效果必须由用户自己看
- 用「应该没问题」「理论上可以」代替检查结果

## 收尾清单

- [ ] `npm run lint` 通过
- [ ] 新增路径逐个 `Test-Path` 为 `True`
- [ ] `git diff --stat` 只落在允许目录
- [ ] 同页 `section.id` 不重复，`index` 连续
- [ ] 没有改动版式字段（或已明确告知用户会重排）
- [ ] 汇报里写清「改了什么 / 影响哪里 / 怎么看」
- [ ] 仍在占位的项已标 `TODO` 并列给用户
