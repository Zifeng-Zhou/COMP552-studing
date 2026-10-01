# 增加、修改与维护学习内容

## 推荐流程

新课件 → 核对原文及图片中的公式 → 按模板撰写中文讲解 → 记录来源页码 → 校验 → 本地预览 → GitHub 更新。

## 基本操作

运行 `npm run add:chapter -- --id 13 --title "Temporal-Difference Learning"` 会创建新文件，已经存在的文件不会被覆盖。创建的是草稿，必须填好并删除 `draft:true` 才能构建。也可以直接复制 `content/chapter.template.json`，手工改名。

目录由 `content/chapters/` 自动生成，按文件名自然排序。沿用 `01.json`、`04a.json`、`13.json` 这样的编号。`id` 必须唯一，使用英文字母、数字或短横线。

## 章节字段

| 字段 | 必填 | 用途 |
| --- | --- | --- |
| id | 是 | 稳定的 URL 编号 |
| title | 是 | 中文章节标题 |
| englishTitle | 是 | 英文主题 |
| group | 是 | 侧栏分组，同名分组自动合并 |
| summary | 是 | 简洁说明本章解决的问题 |
| takeaway | 是 | 开头的一句话直觉 |
| source | 是 | 与 sources.json 完全一致的 PDF 文件名 |
| terms | 是 | en、zh、meaning 对象数组，自动生成术语表 |
| sections | 是 | 下面定义的知识片段数组 |

## 知识片段字段

| 字段 | 必填 | 用途 |
| --- | --- | --- |
| id | 是 | 章内唯一的英文锚点 |
| title | 是 | 知识点标题 |
| paragraphs | 是 | 纯文本段落数组 |
| pages | 是 | 对应 PDF 页码数组，从 1 开始 |
| formula | 否 | label、text、symbols，分别为标题、公式字符串、符号解释数组 |
| example | 否 | title、text，示例说明 |
| note | 否 | title、text，易混点与条件 |
| details | 否 | title、paragraphs，折叠的推导或补充 |
| table | 否 | headers、rows，每行单元格数必须一致 |
| code | 否 | 展示的伪代码纯文本 |
| lab | 否 | 已注册的交互演示名称 |

内容是**纯文本**，渲染器会进行 HTML 转义。不要写 HTML 或 Markdown 标记。公式采用 Unicode 数学字符，避免依赖在线数学字体或 CDN；长公式可在 JSON 字符串中使用 `\n` 分行。引号和反斜线需要符合 JSON 转义规则。

修改已有章节时，只修改 `content/chapters/*.json`，再运行 `npm run build`。不要修改生成的 `course-data.js`，否则下次构建会被覆盖。

## 来源登记

`sources.json` 每条记录至少有 `filename` 和 `pages`。已有课件还保存 SHA-256，方便以后识别版本；新课件的 `sha256` 可选。页码必须真实落在 PDF 范围内。校验通过只表示结构合法，**不替代对公式、内容与页码关联的人工核对**。

## 复用或扩展演示

| lab 值 | 演示 |
| --- | --- |
| expectation | 概率与期望 |
| bandit | ε-greedy / UCB 模拟 |
| regret | 固定 ε 下长期损失示意 |
| softmax | 偏好、概率与梯度更新 |
| discount | γ 和回报 |
| bellman | 一步期望 backup |
| iteration | Line World 的评估、PI、VI |

新增演示：

1. 在 `dist/assets/labs.js` 创建接收容器元素的函数并注册到 `window.RLLabs`。
2. 在 `scripts/validate.mjs` 的 `labTypes` 加入新名称。
3. 如果加入新数学计算，放入 `math.js` 并验证关键结果。
4. 在对应 section 使用 `"lab":"名称"`。

同一章节不要重复同一种演示：当前演示使用固定控件 ID，一章一次可以避免重复 ID。不同章节可以复用。

## 写作准则

每个知识点优先说明：为什么需要它 → 人话直觉 → 准确定义 → 符号解释 → 一个具体例子 → 适用条件与易混点。保留课程符号，发生记号统一时明确说明。不要添加测验、填空、答题或打分功能。补充例子写“教学例子”，模拟结果写清假设，不声称来自原课件实验。

## GitHub Pages 常见问题

- 更新没有显示：先确认 `npm run build` 生成了新数据；再查看 Actions 是否成功。浏览器必要时刷新。
- 草稿阻止构建：填写新内容并删除 `draft:true`，或把未完成草稿移出 `content/chapters/`。
- 课件页码错误：确认使用 PDF 文件页序，而不是截图上的其他页号。
- 资源 404：网站资源必须保持相对路径；不要把 `assets/` 改成 `/assets/`。
- Pages 未配置：仓库 Settings → Pages → Source 选择 GitHub Actions，再手动运行 workflow。
- 没有 Node.js：已有 `dist/index.html` 仍能阅读；在 GitHub 编辑内容后，可由 Actions 自动构建。
