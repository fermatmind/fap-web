# 娱乐测试公开入口 · 本地预览

沿用核心测试 FlagshipLandingShell 的分工。公共组件只负责布局、目录、样张切换、表格和可见 FAQ 的 JSON-LD。每款测试提供 EntertainmentPage 和同语内容。标题、选项、样卡标题、评分与结果解释由各产品负责。核心测试的固定章数、文案导入、样式表与产品判断不进入本组件。

## 接入边界

- 目前只有 scripts/preview/entertainment 引用新组件。现有路由和 TestExploreTemplate、PortfolioFlagshipLanding、MentalAgeClassicPage 继续运行。110 款是经营范围，不自动切换渲染。七宗罪与七美德、傲娇均不注册，MBTI 和核心测试保持独立。
- 后续按明确授权逐款选择接入。每个适配器只导入自身题本和翻译，按 locale 生成 hero、summary、method、profiles 和 faq。样张带稳定 id，可放图卡或图表。目录只展示有内容的章节，热点来源可放 method.origin。
- profiles.kind 选择 bands 连续分段、types 离散类型、dimensions 独立维度。离散结果不超过 30 种时按真实结果 ID 完整列出，保留并列规则。guide 可选，仅指向已核验同语公开指南。年龄差、互猜、比较按需放在 interpretation、related、comparison。
- entry.kind 为 quiz 时注入原引擎可接续的真题。challenge 注入建题和邀请入口，tool 注入计算或计时操作，link 仅保留原生入口。无法续答时不要假装首题计分。双人和工具目前仅做组件测试。
- 生产接入时保留原生开答链接和数据归因。题号、答案、重测、进度交接、私有结果与分享归原产品。广告与同意由原页面策略控制，组件不插入广告或追踪。路由仍提供 metadata、语言互返、面包屑和真实应用信息，FAQPage 由此组件单次输出，避免父层重复。

## 离线验证

在安装过依赖的 fap-web 根运行以下命令。预览文件需放在 public 目录之外。

```sh
node scripts/preview/entertainment/build.mjs /tmp/entertainment-preview.html
node scripts/preview/entertainment/check.mjs /tmp/entertainment-preview.html
pnpm exec vitest run tests/contracts/entertainment-landing-shell.test.tsx
```

预览使用简中、繁中、英文的心理年龄、花语、难相处人格。默认首屏预渲染，切测试或语言后清空内存答卷。样张是示例，作答调用仓库计分函数，只显示简版结果。离线演示不含正式报告、保存分享、广告填充或生产接续。构建脚本按当前 Mental122.jsx 读取静态数组，若源改为动态数据须更新预览适配器。
