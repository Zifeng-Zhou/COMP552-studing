# COMP552 · 强化学习笔记

基于 Rice COMP 442/552 的 29 份课件整理的中英结合学习网站。课程讲师为 Vaibhav Unhelkar。第 25 讲沿用 Fall 2025 版，由 Bill Qian 提供幻灯片、Vaibhav Unhelkar 改编，其余课件按 Fall 2026 课程整理。中文解释直觉，保留英文专业术语；没有练习题、考试或答题环节。

- 29 个章节，171 个知识片段，逐节标注课件文件名和 PDF 页码。
- 7 个可调演示：Expectation、ε-greedy / UCB、固定 ε 的 Regret、Softmax 与 Policy Gradient、Discount、Bellman backup、Line World 迭代。
- 章节目录、学习地图、术语速查、移动端布局、键盘操作。
- HTML / CSS / JavaScript；没有运行时依赖、API key、后端或 CDN。离线也可阅读。

## 立即打开

解压后双击 `dist/index.html`。内容和演示可直接运行，浏览器不需要联网。

开发预览（安装 Node.js 20 或以上）：

```bash
npm run dev
```

打开 `http://localhost:4173`。无第三方 npm 包，因此不需要 `npm install`。

## 放到 GitHub 并发布

1. 在 GitHub 创建仓库，例如 `comp552-learning`。
2. 把本项目**文件夹内的全部内容**上传到仓库根目录，保留 `content/`、`dist/`、`scripts/`、`docs/`、`package.json` 和 `.github/workflows/pages.yml`。不要只上传 ZIP，也不要多套一层文件夹。
3. 使用 `main` 作为默认分支。若名称不同，修改 `.github/workflows/pages.yml` 的 `branches`。
4. 进入仓库 **Settings → Pages → Source → GitHub Actions**。
5. 在 Actions 中运行 **Publish learning notebook**，或推送一次更新。成功后从 Pages 页面打开网站地址。

Git 命令（把占位地址替换为你实际创建的空仓库地址）：

```bash
git init
git add .
git commit -m "Add COMP552 learning notebook"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

该仓库没有预设 GitHub 账户或远程地址；尚未替你创建 GitHub 仓库。使用 hash 路由和相对资源路径，支持 GitHub Pages 的 `/repository/` 子路径，刷新章节不会出现服务端路由 404。

官方配置说明：<https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site>（2026-10-01 核对）。

## 增加下一份课件

```bash
npm run add:chapter -- --id 29 --title "新课件的标题"
```

1. 编辑 `content/chapters/29.json`：填写标题、讲解、公式、例子、术语和 PDF 页码。
2. 将新课件的文件名、页数加入 `content/sources.json`，例如 `{"filename":"29_New Lecture.pdf","pages":25}`。
3. 完成内容核对后删除 `draft: true` 字段。
4. 执行 `npm run build` 与 `npm run check`，打开网站检查。推送 GitHub 后自动发布。

新增文件会自动进入目录、学习地图、前后章导航和术语列表。无需改 `app.js`。这里提供的是扩展机制，不是自动识别 PDF 的服务。

详细说明：[内容维护指南](docs/CONTENT_GUIDE.md) · [用于整理新课件的提示词](docs/CONTENT_PROMPT.md)。

## 文件结构

| 路径 | 用途 |
| --- | --- |
| `content/chapters/*.json` | 章节内容的唯一编辑源 |
| `content/chapter.template.json` | 新章节模板 |
| `content/sources.json` | 原课件文件名、总页数与校验值 |
| `dist/index.html` | 可直接打开的网站入口 |
| `dist/assets/app.js` | 页面与路由 |
| `dist/assets/styles.css` | 响应式样式 |
| `dist/assets/labs.js` | 交互演示界面 |
| `dist/assets/math.js` | 演示使用的数学算法 |
| `dist/assets/course-data.js` | 自动生成的数据包，不要手动编辑 |
| `scripts/` | 构建、检查、扩展与本地预览 |
| `.github/workflows/pages.yml` | 自动验证并发布到 GitHub Pages |

## 检查

```bash
npm run build
npm run check
npm test
```

构建检查包括：章节 ID 唯一性、必需字段、课件页码范围、交互类型和表格结构。数学检查覆盖 Softmax 数值稳定性、ε-greedy 概率、梯度方向、折扣阈值、Bellman 固定点、策略改进与可复现的 Bandit 模拟。

## 内容口径

网站采用 `S_t, A_t, R_{t+1}, S_{t+1}` 的统一时间索引。PDF 引用页码为文件中的 1-based 页序号。

- 固定 ε 的行为不保证最优，与补充课件一致。
- ε 始终表示均匀探索概率；06 第 10 页与第 5 页的顺序差异已在网站说明。
- Baseline 的无偏条件、课件更新平均值的先后顺序差异已注明。
- 教学实例和模拟曲线不冒充课件实验结果。Bandit 图是一条固定种子随机轨迹。
- Line World 遵循课件转移与奖励；默认 γ=0.9，可切至课件的 1；采用同步更新。
- 第 18–21 章接续策略梯度，涵盖 REINFORCE、Actor–Critic、DDPG 与离策略学习。第 22–28 章介绍反馈与示范、逆强化学习、蒙特卡洛树搜索、部分可观测决策、奖励设计与负责任的强化学习。
- 第 13–17 章从 COMP552-Chapters-13-17.zip 内容包合入，来源页数与 SHA-256 沿用包内记录。包内未附原始 PDF，本次仅验证内容结构及页码范围，未独立复核原图公式、页码对应关系或 PDF 校验值。
- 第 18–28 章的引用使用原始 PDF 页序，页数与 SHA-256 已登记在 `content/sources.json`。
- 网站内容为重述和讲解，不附带原 PDF；原课件作者及原材料权利不变。
