# Pandazki's blessed skills ~

> 赐福技能包，给你的 Claude 进行一些奇怪的加持

这是一个个人技能仓库，收集了一些让 Claude 获得奇妙能力的 skills。它们可能实用，可能脑洞，但都是认真实现的。

Blessed skills to give your Claude some weird superpowers. A collection of quirky yet thoughtfully crafted skills that extend Claude's capabilities in unexpected ways.

---

## babel-lens

语言处理工具集，专注于帮助中文母语者深度理解英文内容。

### bilingual-reader

将英文内容转化为中英对照的交互式页面，配合 AI 生成的中文洞察注释和深度分析。不只是翻译，而是帮你读懂、读透。

适合阅读英文技术文档、博客、长文等任何需要深度理解的内容。

**示例效果：**

- 输入文章：[The Second Half](https://ysymyth.github.io/The-Second-Half/) - 关于 AI 强化学习突破的技术文章
- 生成过程：[查看完整对话](https://claude.ai/share/36aac2c8-e6f3-4c5d-acd3-29b89f3c388d)
- 生成结果：[交互式双语阅读器](https://claude.ai/public/artifacts/6c7a7305-22fc-4598-99cc-cdd130918204)

![Bilingual Reader 效果展示](./assets/BilingualContentViewer.png)

左侧英中对照阅读，右侧 AI 洞察同步滚动，支持段落高亮联动。

[查看详细文档](./bilingual-reader/SKILL.md)

---

## Installation

**从 GitHub 安装：**

```bash
/plugin marketplace add Pandazki/blessed-skills
/plugin install babel-lens@blessed-skills
```

**本地安装：**

```bash
git clone <your-repo-url>
cd blessed-skills
```

在 Claude Code 中：
```bash
/plugin marketplace add /path/to/blessed-skills
/plugin install babel-lens@blessed-skills
```

---

## Philosophy

当脑子里冒出"诶这个好像可以让 Claude 做到"的想法时，就把它实现出来。这个仓库是这些想法的容器。

---

## License

MIT
