# 娱乐测试公共 UI v1.2 本地预览

主入口为 `scripts/preview/entertainment/generate.mjs` 与 `serve.mjs`。旧 Preview.tsx、build.mjs、check.mjs 属于三款单文件原型，不进入 v1.2。预览仅监听 127.0.0.1，所有响应带 noindex。严禁把预览服务作为正式路由发布。

## 接入

- `registry.ts` 读取 ENT110-20261218 的 110 款经营范围。仅 pilots 中明确选择的五款进预览。产品注册与可用语言分开，新增语言要提供对应 UI、内容、可用玩法、结果和规范路径。当前仅开放 zh、zh-TW、en。注册表不加载产品题库。
- `Master.tsx` 编排首屏、交互、目录、章节和收口。心理年龄用原页面的插槽及样式，保留原 Gallery、InlineStart、Session 和结果计算。未传入渲染器的现有路由继续使用原路径。其余产品用 EntertainmentLanding。样张、计分、互动由 products 内的适配器提供。
- `handoff.ts` 按产品、语言、版本或挑战标识隔离状态。一个标签页内短期草稿，存储不可用时保留内存。心理年龄接续只切换到 /take，不传答案。存储全部禁用时整页重载会丢失未保存进度。
- `links.mjs` 只读核对主测、已注册的总图鉴、观察期指南、辅助页和现有主测推荐目标。先运行 links，再运行 generate。不可确认的 URL 不得自动放行，不再枚举单型结果页。
- 预览不注入任何广告、同意提示或追踪脚本。构建期读取 adPlacement 和 bannerPaths，测试覆盖公开页与敏感答题例外。未来接入线上由原路由统一执行，不得在产品配置再次授权广告、追踪或推断同意。
- 本地框架替代 Next 导航、图片和答题页外框。站点页头、页脚和全局样式来自匿名基准快照。导航、页面外部链接和站点设施不属于本机应用。好友使用真实题包和抽题函数，邀请及计分由限时内存服务模拟，无生产写入。月相计算依赖 astronomy-engine，原人格测验另保留。

## 复验

在 fap-web 根执行。W 指向仓库外的独立可写目录，ENT_INVENTORY、ENT_PRUNED、ENT_PACK 分别是经营 JSON、长期处置 CSV、friendship/v1/questions.json 的只读路径。使用与仓库匹配的 Node、依赖和 Chromium。基准及链接检查需要公开网络。服务与测试共用相同的 W。

```sh
export NODE_ENV=production
export NODE_PATH="$PWD/node_modules"
P=scripts/preview/entertainment
node "$P/baseline.mjs"
node "$P/links.mjs"
node "$P/generate.mjs"
node "$P/serve.mjs"
```

另一个终端执行 parity.mjs、matrix.mjs、stress.mjs、continuation.mjs、performance.mjs。端口默认 4387，性能复测临时使用 4389。parity 比较测试主体，排除动态外壳，统一等待字体和图片解码。matrix 逐页核对 SSR 标记、同源 FAQ、语言互链、横向溢出、加载的脚本和可点击交互。stress 在同一浏览器上下文内模拟拒绝 Cookie、sessionStorage 和 localStorage，并以另一浏览器上下文打开邀请。performance 测量本地 SSR 进程与单页初始 JS，不能用于推算生产 PM2 峰值。

## 结果 SEO 模式与扩语

- 内容责任由 `product.ts` 的 ResultSeo 决定。新产品默认使用 inline 配置。每语种一个主测 URL。Module 04 在初始 HTML 输出全量离散结果或分段，ItemList 只引用所在文档的结果 ID。不得提供独立结果链接、按结果 ID 生成子页或重定向既有子页。
- 五款样板均采用 Plan A。心理年龄按现网五段输出速查表，其余四款用原生 details 展示完整 SSR 表格。折叠只改变可见性。ItemList 与正文同源。禁止按结果数量触发 Plan B。
- Plan B 仅经人工批准后显式使用 consolidated 配置。需要独立搜索需求或显著流量，同时提供主测无法替代的解读或统计价值。每语种限一个主测和一个固定总图鉴。单点热梗优先交给 CMS，博客另可承接网站实测比较、跨测比较和玩法起源。扩语不依赖博客。
- 注册的 legacyGuide 和 auxiliary 仅声明已有目标的同语链接，不生成路由，不参与新的候选清单及互返，不改变任何存量索引。心理年龄保留既有读分指南入口，2027-01-14 仅复核，不自动退场。本机访问该指南经临时跳转到原线上地址。好友默契的 questions、how-to-play 和 scores 链接直接进入已核实的线上页面。目标不可用时隐藏链接，不回退到其他语种。
- 生产存量处理与 UI 模式解耦。任何历史重定向或退索引须独立审核。本次仅生成 15 个主测候选，原有页面是否继续发布由原路由负责。
- 本地 public-urls.json 是可索引候选清单，唯一输入是通过规范 URL、同语、可用性、索引和精确剪枝检查的页面。与生产 Sitemap 隔离。主测和图鉴分别生成语言互返，英文缺席时不输出英文 x-default。noindex、未就绪或属于剪枝清单时移除该链接，不允许另造替代子页。P0 与 P1 的 1,532 个历史 URL 保持原状态，2027-01-14 的复评也不自动改变其索引。
- 个人答案不给公开路径。个人结果、私有 take、邀请和挑战永远 noindex, nofollow，永不进入 Sitemap、hreflang 或公开 ItemList。主测内本地计算不把用户答案写入 SSR 或 URL。公开分享使用同语规范主测地址，禁止附加参数、个人结果和邀请标识。好友功能性邀请仅供定向参与，独立于公开分享。
- 运行 `node scripts/preview/entertainment/seo-check.mjs` 核对三语公开候选、私有入口、锚点和结构化数据。新增语种时同步配置语言标签、对应产品就绪状态、真实内容和已核实路径。4–17 语合约测试采用合成状态，不表示这些语言已上线。

## v1.2 生产接入

生产主测由 Next.js 原路由提供。花语、难相处人格和月相从已本地化的 PortfolioFlagshipLanding 获取首题和原编辑内容，通过 LiveLanding 接入公共模块。首选项由 firstChoice 按语言、私有路径、版本及题号隔离，在 /take 启动时消费一次。真实计分、结果、活动及同意判断沿用 QuestionnaireRunner。月相日期仅在浏览器内计算。心理年龄保留原独立答题文档，好友默契的创建、邀请和管理使用原 FriendshipClient。线上入口不引用本地模拟服务。

4387 仅作视觉与交互开发预览。发布验收须额外验证 Next.js 构建、实际 /take 接续与返回，以及好友创建页和访客链路。好友生产页沿用三张雷达样卡、题库链接和完整说明。原有编辑内容及主测元数据继续由原页面提供。
