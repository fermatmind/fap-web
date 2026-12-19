# FermatMind 公共母版 UI 技术架构索引

[仓库规则](../../AGENTS.md#shared-ui-masters)适用于问答、设计、派单、SEO、多语言、实现与验收。**未经站主明确二次授权，禁止单独给页面搭建 UI。** 单个 URL 或截图只用于定位问题。不得复制母版、另写页面样式、向正文注入样式，或用一次性组件、产品和语言条件绕开母版。

## 先定位，再回答

1. 确认板块、页面类型、语种和当前版本。区分目录、公开落地页、答题、私有结果、报告和分享图。逐项查路由分支、开关、组件、内容源及回退。未核实项标明待核实。
2. 先说明视觉基准与复用模块，再判断问题来自素材、数据映射、启用条件还是公共组件。各板块保留自己的视觉标准。若尚无获批母版，先提同类页面公共方案。
3. 内容错误在获派字段内更正。公共能力缺口由有权限的技术集成窗统一解决，其他窗口交回模块、复现条件、影响范围和期望能力。常规内容适配无需新增审批。
4. 确需独立 UI 时，先说明公共方案为何不足，等站主针对具体页面、语种、模块和差异作出明确二次授权。在现有任务记录中注明授权定位、影响范围和回退方法。授权不延伸至其他页面、冻结范围或发布。MBTI 和七宗罪的历史差异不产生新授权。七宗罪与七美德三语结果、高清分享图及影响输出的依赖继续按基线 `278ffb4fb` 冻结。

**回答示例**　“反馈来自娱乐测试落地页，视觉基准为心理年龄。先核对当前语种是否启用 Foundation，再核对样张字段和手机素材。如果同组件的其他页面也裁切异常，交技术集成窗排查公共图片组件，并复验同类页和母版。”

## 按页面类型查入口

以下路径按 `36d907e16` 核对。路由列相对于 `app/(localized)/[locale]/`，对应目录内的 `page.tsx`。另查 `app/(traditional)/zh-TW/` 等独立路由及具体产品分支。表中列出已有实现，生产启用情况须按任务版本实测。没有明确指定视觉样板的类别，以该类型现行获批公共布局为参考，不能自行指定单页为新标准。

### 核心测试

- `tests/[slug]` 按产品和语言选择组件。先查 `components/tests/master/` 中的公共模块，再查 `components/tests/flagship/FlagshipLandingShell.tsx` 与实际调用方，例如同目录的 `Big5FlagshipLanding.tsx`。对 IQ、MBTI 及其他分支逐项核实，不能假设所有测试共用一个外壳。
- 按产品查 `content/tests/flagship/` 等真实内容入口。六项核心测试首屏 H1、元数据标题及版本按钮遵循仓库产品归属规则，核对 `lib/tests/assessmentLandingUi.ts` 及现有表单助手。题本、版本可用性、计分、报告与 CMS 权限保持原归属。
- 对照同产品获批版本的首屏、版本选择、样例、开答和章节，复用外壳时核对 `tests/contracts/flagship-landing-shell.contract.test.ts`。

### 娱乐测试

- 视觉基准是简中、繁中、英文的 `/<locale>/tests/explore/mental-age`。核心测试仅供技术组织方式参考。核对 `tests/explore/[slug]`、`tests/play/[slug]` 和产品入口。旧预览或原型说明不能代替真实路由。
- 公共目录为 `components/entertainment/landing/foundation/`。从 `sources.ts`、`rollout.ts`、`admission.ts` 核实来源及启用状态。心理年龄保留 classic 路径。内容包适用分支由 `Native.tsx` 或 `Representative.tsx` 调用 `assets.ts` 的 authored，在 `assetModel.ts` 中通过 applyContent 合并，再由 `Landing.tsx` 等组件渲染。核实实际入口，不能因存在 JSON 键就判定已接入。
- 内容任务只写获派的 `components/entertainment/landing/foundation/copy/assets.json` 中的 `语言/slug` 键和授权的 `public/images/entertainment/<slug>/<语言>/` 新素材。图片题、计算器、游戏等保留原交互和引擎。字段缺失交工程，不修改题本、计分或上线名单。
- 沿页面顺序核对首屏事实、样张、开答、目录、成果、说明、方法图、解读、图鉴、对比、FAQ、底部入口及手机悬浮栏。检查 `data-ent-foundation`、实际内容和交互接续。核对 `tests/contracts/entertainment-foundation.*.tsx`。本机 `NEXT_PUBLIC_ENT_ACTIVITY_PREVIEW=1` 仅用于候选预览，禁止据此判定生产启用。

### 博客、人格与职业引擎

| 页面类型与路由 | 公共渲染及内容定位 | 双端核对重点 |
|---|---|---|
| 博客列表与分类 `articles`、`articles/category/[slug]` | `components/articles/BlogArchive.tsx`。旧 `blog` 与 `blog/[slug]` 在该路由组执行重定向 | 分类、列表、分页和详情入口 |
| 文章详情 `articles/[slug]` | `lib/cms/articles.ts`、`components/articles/ArticleEditorialLayout.tsx`，检查正文清洗及实际布局分支。正文、封面及 alt 走已有 CMS 流程 | 标题、图文、目录、表格、文尾及语言切换 |
| 人格目录 `personality` | `lib/mbti/personalityHub.adapter.ts`、`components/personality/MbtiHubTypeGuide.tsx` | 分组、类型入口及同语链接 |
| MBTI 类型 `personality/[type]` | `lib/cms/personality.ts`、`lib/cms/personality-sections.tsx`、`components/personality/MbtiReaderLayout.tsx` | 阅读布局、章节、跨类型内容及测评入口 |
| 大五与九型子页 `personality/big-five/[...slug]`、`personality/enneagram/[...slug]` | `lib/cms/personalityPublicAssetLoader.ts`、`components/personality/PublicContentAssetRenderer.tsx`，另查百科分支 | 内容资产匹配、图表、导航与回退 |
| 职业目录 `career` | `lib/career/adapters/adaptCareerDirectory.ts`、`components/career/CareerOccupationDirectory.tsx` | 分类、筛选及可访问详情 |
| 职业详情 `career/jobs/[slug]` | `lib/career/pageDisplay.ts`、`components/career/display/CareerPageTemplate.tsx` 和同目录 CareerDisplaySurface，核实数据与显示分支 | 职业身份、章节、表格与对比入口 |
| 职业对比 `career/compare` | `lib/career/compare.ts`、`components/career/CareerCompare.tsx` | 两侧数据、窄屏对比、选择与跳转 |
| 职业指南 `career/guides/[slug]` | `lib/cms/career-guides.ts`、`components/content/CareerGuideBody.tsx` | 正文、关联职业及主测入口 |

这些入口供定位使用。CMS、后端和适配器各自的写入权限不因列入索引而改变。职业测评、结果、分享图和私有报告均须单独核对。

## 派单、验收与维护

- 内容派单写明产品与语言、视觉样板、公共组件和内容接口、可写字段与素材范围、保护项、预算与停止点。WorkBuddy 等内容执行端只准备获派文字、图片、图表和数据，禁止写 UI，遇缺口交工程。
- 对实际 UI 变更，电脑与手机逐模块对照基准，核对布局、图片、换行、遮挡、交互和必要差异。可用 1440×1000 与 390×844 作为起点。共享层变更另查受影响的同类页、语言、回退及冻结边界。分别记录本地候选和生产实测状态。
- 一行回执用「页面与语种｜视觉基准｜实际组件与数据源｜启用条件｜问题层级与影响范围｜双端证据｜必要差异或授权定位｜交付状态」。
- 新板块或路由变更时在此更新对应条目，注明核实版本、页面类型、视觉基准、路由、组件、内容归属、允许差异和验收样例。旧工作树缺索引时可用 `git show origin/main:docs/architecture/shared-ui-masters.md` 查主线，再回到任务版本核实。
