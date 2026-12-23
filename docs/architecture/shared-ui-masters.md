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

- 11 款落地页的静态内容入口见 `content/iq-master/entries/`。八款章节型页面按 `order.ts` 核对简中章节，`chinese.ts` 聚合简中配置，产品同名文件提供繁中和英文配置。三语沿用 `Edition` 的导航、章节覆盖和阅读指引字段。未覆盖的位置保留产品原有内容，职业测试简中沿用完整章节标题。
- IQ 在 `iq.ts` 按模块维护三语文字。MBTI 在 `mbti.ts` 取用现有语种字典组装导航和职业表。AI 职业替代测试按 `job.<locale>.ts` 取用各语种配置。人物肖像由 `media.ts` 复用原有路径解析器。新增内容先检查对应组件实际消费的字段，动态计算、产品交互及 SEO 仍由原调用方负责。

### 娱乐测试

- 归档落地页由 `archiveScope.ts` 限定 153 款问卷、97 款故事和三种语种，仍受 `admission.ts` 保护优先级约束。`Native.tsx` 分派到 `ArchiveLanding.tsx`，复用心理年龄的 Landing、Samples 和阅读模块。开场提问来自 `copy/archivePrompts.json`，三语问答、来源及提示补充来自 `copy/archiveEditorial.*.json`，其余读取对应题本、指南和既有本地化文案。沿用原表单前往独立 `/take?start=1`，结果链接来自各自的路径函数。分支故事按选择推进，不显示固定题数。保留 Weton 独立历法工具。母版准入与 SEO 归档策略相互独立。
- 归档页在组装文案和结果链接后由 `archiveArt.ts` 读取 `copy/archiveArt.json`。按 slug 选配，未配置沿用原展示。`images` 按文件名提供 zh、zh-TW、en 三语 alt，共用 `public/images/entertainment/<slug>/shared/`，`directory-cover` 仅引用本产品目录封面。四张不同的 `samples` 按样张顺序排列，`benefits` 三项允许空位，`atlas` 按结果 ID 匹配。计分可选 `method` 图片或三语 `charts` 原生条形图。FAQ 与底部不配图。

- 落地页与心理年龄三语保持一致。FAQ 只展示问答，底部直接展示开答区。既有 `answers`、`closing` 配图配置与压缩素材保留备用，落地页不渲染这两处配图。

- **站主二次授权保护（2026-12-21）**　以下 14 款沿用 `177479397` 的简中、繁中、英文独立测试入口，与七宗罪同级保护。后续修改页面、文案、图片、题本、计分、作答、结果、分享或影响其输出的共享依赖前，须说明具体产品、语种、模块及差异，取得站主明确二次授权。批量启用、翻译、预览开关与已有内容包均不构成授权。保护由 `foundation/admission.ts` 及契约测试约束，保留未启用的内容与图片，禁止据此推定上线。
  - `political-coordinates`、`8-values-political`、`tsundere-dere-type`、`chiikawa`、`global-history-quiz`、`gta-6-character-quiz`、`friendship-quiz`、`cyberpunk-edgerunners`、`reaction-time-test`、`cps-test`、`would-you-rather`、`spirit-animal`、`aura-color`、`moral-alignment`。

- 视觉基准是简中、繁中、英文的 `/<locale>/tests/explore/mental-age`。核心测试仅供技术组织方式参考。核对 `tests/explore/[slug]`、`tests/play/[slug]` 和产品入口。旧预览或原型说明不能代替真实路由。
- 公共目录为 `components/entertainment/landing/foundation/`。从 `sources.ts`、`rollout.ts`、`admission.ts` 核实来源及启用状态。心理年龄保留 classic 路径。内容包适用分支由 `Native.tsx` 或 `Representative.tsx` 调用 `assets.ts` 的 authored，在 `assetModel.ts` 中通过 applyContent 合并，再由 `Landing.tsx` 等组件渲染。核实实际入口，不能因存在 JSON 键就判定已接入。
- **繁中和英文落地页**　适用范围由 `admission.ts` 的 `isEditionTarget` 根据已发布简中名单和保护边界计算。125 款包括 100 款集合、25 款其他入口（含自走棋）。`publishedEditions` 单独列明语言与产品，已接入这 125 款的繁中和英文内容。三语优先引用同一个无语言依赖的图片文件。含简中说明的图改用各语言原生图表，练习题中作为题材的外语例句可共用。未加入的页面保持原入口。心理年龄与冻结产品不走这条内容路径。
- 沿用原语种页面的题本与答题组件，由 `NativeLanding` 读取 `copy/editions.en.json` 或 `copy/editions.zh-TW.json` 的 slug 键，经 `packSchema`、`authored`、`Landing` 装配。参考两份文件中的 `temperament`、`aesthetic-core-test`。逐款提供本地化首屏、四张样张、三项收益、含义、计分、解读、结果表、比较、FAQ 与结尾。核对 FAQ 问答及本语言指南链接。经典原型的计分、并列、概念说明从本语种 guide 按 ID 取用，勿带入旧保存承诺。单独检查原引擎的开答、重测、结果、结构化数据和专用控件。
- 共用无字图直接引用同一产品 `shared/` 的原 URL。保留历史路径的中性图片须看图确认后逐文件列入 `copy/sharedLegacy.json`，可直接引用原 `zh/` 地址，不复制。含文字图片限当前语言。移动裁切同样检查路径，alt、caption 单独本地化。柱图使用 `scoring.art` 的 bars，逐项核对源图数据、上限、顺序及单位。新增样板需同步准入和真实路由测试，运行 `pnpm exec vitest run tests/contracts/entertainment-foundation.editions.test.tsx tests/contracts/entertainment-foundation.test.tsx` 后做浏览器验收。
- 简中集合页以 `usesCollectionCopy` 为准。文字来自 `copy/collection.zh.json`，独立插画来自 `copy/collectionArt.json` 的 slug 键。先由 `authored` 校验并装配文案、建立图鉴链接，再由 `collectionArt.ts` 的 `attachGallery` 只叠加媒体，保留样张原句、链接和未配置位置的默认素材。集合页不读取旧内容包中的示范稿。
- 集合插画只写获派的图片键和 `public/images/entertainment/<slug>/{shared,zh,zh-TW,en}/` 对应文件。无字图用 shared，有文字或文化差异时用 locales 下对应语言的 source。每种语言须独立提供 alt，未配置该语言时保留母版原状。新语言素材不会改变上线名单。参考 `logical-reasoning` 的图表。执行 `pnpm exec vitest run tests/contracts/entertainment-collection-art.test.tsx tests/contracts/entertainment-collection-foundation.test.tsx` 后，再按下方顺序做浏览器验收。
- 其余使用完整内容包的页面，内容任务只写获派的 `components/entertainment/landing/foundation/copy/assets.json` 中的 `语言/slug` 键和授权的 `public/images/entertainment/<slug>/<语言>/` 新素材。图片题、计算器、游戏等保留原交互和引擎。字段缺失交工程，不修改题本、计分或上线名单。
- 沿页面顺序核对首屏事实、样张、开答、目录、成果、说明、方法图、解读、图鉴、对比、FAQ、底部入口及手机悬浮栏。检查 `data-ent-foundation`、实际内容和交互接续。核对 `tests/contracts/entertainment-foundation.*.tsx`。本机 `NEXT_PUBLIC_ENT_ACTIVITY_PREVIEW=1` 仅用于候选预览，禁止据此判定生产启用。

### 博客、人格与职业引擎

| 页面类型与路由 | 公共渲染及内容定位 | 双端核对重点 |
|---|---|---|
| 博客列表与分类 `articles`、`articles/category/[slug]` | `components/articles/BlogArchive.tsx`。旧 `blog` 与 `blog/[slug]` 在该路由组执行重定向 | 分类、列表、分页和详情入口 |
| 文章详情 `articles/[slug]` | `lib/cms/articles.ts`、`components/articles/ArticleEditorialLayout.tsx`，检查正文清洗及实际布局分支。正文、封面及 alt 走已有 CMS 流程 | 标题、图文、目录、表格、文尾及语言切换 |
| 人格目录 `personality` | `lib/mbti/personalityHub.adapter.ts`、`components/personality/MbtiHubTypeGuide.tsx` | TypePairPicker.tsx 合并双型选择与默认展开索引。分组、类型入口及同语链接由已发布目录和 lib/personality/mbtiGalleryCopy.json 共同提供 |
| MBTI 类型 `personality/[type]` | `lib/cms/personality.ts`、`lib/cms/personality-sections.tsx`、`components/personality/MbtiReaderLayout.tsx` | 三语详情单卡、对比双卡共用 ComparisonStudio.tsx。台繁正文走 TraditionalMbtiCurrentReader.tsx。按路由顺序逐卡核对同语名称、分组、基础型头像、功能栈和 lib/personality/mbtiReportText.ts 的演示文案。只在后缀卡显示 NERIS 补充轴。保留 CMS 正文与测评入口 |
| 大五与九型子页 `personality/big-five/[...slug]`、`personality/enneagram/[...slug]` | `lib/cms/personalityPublicAssetLoader.ts`、`components/personality/PublicContentAssetRenderer.tsx`，另查百科分支 | 内容资产匹配、图表、导航与回退 |
| 职业目录 `career` | `lib/career/adapters/adaptCareerDirectory.ts`、`components/career/CareerOccupationDirectory.tsx` | 分类、筛选及可访问详情 |
| 职业详情公共母版 `career/jobs/[slug]`（另查 `app/(traditional)/zh-TW/career/jobs/[slug]/page.tsx`） | 生产母版：`components/career/display/CareerProductionDisplaySurface.tsx`（经 `CareerDisplaySurface.tsx` 分发，样式 `CareerProductionVisual.module.css`，数据适配 `lib/career/pageDisplay.ts`、`lib/career/displaySurface.ts`、`lib/career/careerPage.ts`）。兼容分支：`CareerDisplaySurface.tsx` 非生产分支与 `CareerPageTemplate.tsx`。数据源：Laravel `/v0.5/career/jobs/{slug}`（`CareerJobDetailController` → `CareerFilePageReader` → `CareerPageProjector`，权威清单 `backend/content_assets/career/current/manifest.json`，1,046 职业 × 3 语 = 3,138 页）及 `/v0.5/seo/sitemap-source?projection_contract=career.navigation.links.v1`（`fetchCareerLinkTargets.ts`） | 三语共用一套生产母版（`en`/`zh` 经 `proxy.ts` + `requestHandoff.ts` 预读交接，`zh-TW` 经独立路由接入并传繁中界面文案）。启用条件：后端发布资格与内容指纹校验通过（`publish_status`、`verified_locales`、`ai_link_eligible` 三字段合同）。核对职业身份、章节目录、任务表、薪资、FAQ、结构化数据、同语链接、canonical/hreflang 与 390/768/1440px 布局 |
| 固定职业对比公共母版 `career-compare/[pair]`（另查 `app/(traditional)/zh-TW/career-compare/[pair]/page.tsx`） | 生产母版：`components/career/ModularCareerComparison.tsx`（样式 `ModularCareerComparison.module.css`，模块逻辑 `lib/career/modularComparison.ts`，按需分片读取器 `lib/career/comparisonRepository.ts` 及轻索引 `lib/career/modularComparisons/discoverability.ts`）。兼容分支：`lib/career/fixedComparisonDraft.ts` + `renderSimpleMarkdown`（仅 3 组草稿型对比，`noindex, follow`）。数据源：版本化只读 JSON 内容包（735 组 × 3 语 = 2,205 页模块化对比，与 77 MB 静态源码注册表解耦） | 三语共用一套生产母版（`zh-TW` 路由委托至 `[locale]/career-compare/[pair]/page.tsx`）。启用条件：`FERMATMIND_FIXED_COMPARE_ENABLED !== "0"`、可信清单与分片 SHA-256 校验通过、撤稿/禁用优先于回滚（含 `publish_status`、`verified_locales`、`ai_link_eligible` 三字段合同）。核对双栏对比矩阵、交互岛、工具卡、FAQ、来源、同语链接、canonical/hreflang 与三档视口 |
| 自选职业对比工具 `career/compare`（非固定职业对比母版） | `lib/career/compare.ts`、`components/career/CareerCompare.tsx` | 交互工具，保持 `noindex, follow`，独立于固定职业对比公共母版 |
| 职业指南 `career/guides/[slug]` | `lib/cms/career-guides.ts`、`components/content/CareerGuideBody.tsx` | 正文、关联职业及主测入口 |

### 职业引擎双公共母版边界（核实基线：`fap-web` `1f68f77ec` / `fap-api` `d56d0cf02`）

- **唯一两套公共母版**：职业引擎仅保留「职业详情公共母版（`CareerProductionDisplaySurface`，覆盖 3,138 页）」与「固定职业对比公共母版（`ModularCareerComparison`，覆盖 2,205 页）」。**严禁再建立第三套职业页面公共母版**，不得按职业 slug 或语言复制模板、单建 CSS 或硬编码专属布局。
- **三语与多语言扩展**：`en`、`zh`（API `zh-CN`）、`zh-TW` 共用两套 UI 母版；未来新增语言仅扩展内容资产、清单元数据、界面词与语言映射，不复制 UI 母版。
- **可配置字段与预留资格合同**：两套母版统一通过适配器读取 `publish_status`（`published|unpublished|withdrawn|unknown`）、`ai_link_eligible`（`boolean`，默认 `false`，与入口展示解耦）、`verified_locales`（`string[]`，默认 `[]`）及其版本/指纹绑定字段；详情页另通过 `display.component_order`、`display.section_titles`、`display.interface` 配置模块呈现，固定对比页通过 `defaultPlugins`（`ai`/`thirtyDay`）及版本清单配置模块呈现。
- **文件归属与验收范围**：职业详情前端文件归属 `app/(localized)/[locale]/career/jobs/[slug]/`、`app/(traditional)/zh-TW/career/jobs/[slug]/`、`lib/career/`、`components/career/display/`，后端文件归属 `backend/app/Http/Controllers/API/V0_5/Career/`、`backend/app/Services/Career/`、`backend/app/Domain/Career/Display/`；固定职业对比前端文件归属 `app/(localized)/[locale]/career-compare/[pair]/`、`app/(traditional)/zh-TW/career-compare/[pair]/`、`lib/career/comparisonRepository.ts`、`lib/career/modularComparison.ts`、`components/career/ModularCareerComparison*`。任一母版变更须执行三语契约测试、全量 URL 自动化回归（3,138 详情 / 2,205 对比）及 390/768/1440px 代表页双端视觉验收，不得改动自选对比工具 `/career/compare` 与保护资产。

这些入口供定位使用。CMS、后端和适配器各自的写入权限不因列入索引而改变。职业测评、结果、分享图和私有报告均须单独核对。

## 派单、验收与维护

- 内容派单写明产品与语言、视觉样板、公共组件和内容接口、可写字段与素材范围、保护项、预算与停止点。WorkBuddy 等内容执行端只准备获派文字、图片、图表和数据，禁止写 UI，遇缺口交工程。
- 对实际 UI 变更，电脑与手机逐模块对照基准，核对布局、图片、换行、遮挡、交互和必要差异。可用 1440×1000 与 390×844 作为起点。共享层变更另查受影响的同类页、语言、回退及冻结边界。分别记录本地候选和生产实测状态。
- 一行回执用「页面与语种｜视觉基准｜实际组件与数据源｜启用条件｜问题层级与影响范围｜双端证据｜必要差异或授权定位｜交付状态」。
- 新板块或路由变更时在此更新对应条目，注明核实版本、页面类型、视觉基准、路由、组件、内容归属、允许差异和验收样例。旧工作树缺索引时可用 `git show origin/main:docs/architecture/shared-ui-masters.md` 查主线，再回到任务版本核实。
