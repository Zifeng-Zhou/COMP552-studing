# 给 AI 的新课件整理提示词

请阅读我上传的新课件，按照随附 content/chapter.template.json 与 docs/CONTENT_GUIDE.md，为 COMP552 学习网站生成新的章节 JSON。

要求：

1. 中文讲解，保留重要英文术语；通俗但不牺牲数学准确性。
2. 先说明它与已学 Bandits / MDP / Bellman / Planning 的关系，再逐步展开。
3. 每个 section 提供真实 PDF 页码；图片中的公式需要查看原图，不能根据乱码猜测。
4. 给出直觉、公式和符号含义、一个具体例子、适用条件与易混点。
5. 原课件事实与补充教学例子要区分；不捏造实验结论。
6. 不设置练习题、测试、填空、答案或打分功能。
7. 使用 S_t, A_t, R_{t+1}, S_{t+1} 的一致时序；如课件不同，明确解释映射。
8. 字符串为纯文本，不放 HTML/Markdown；公式使用 Unicode，长公式用 JSON 的 \n 换行。
9. 返回完整章节 JSON，另给 sources.json 所需的 filename 和 pages；不得替换已有章节。
10. 阅读完成后删除 draft:true；若来源或某个公式无法确认，保留草稿并说明具体缺口。

我将提供章节编号、课件 PDF、模板和维护指南。
