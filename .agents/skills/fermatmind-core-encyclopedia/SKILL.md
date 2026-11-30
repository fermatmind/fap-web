---
name: fermatmind-core-encyclopedia
description: Prepare and independently verify FermatMind trilingual RIASEC, career planning, Jungian archetype and Enneagram encyclopedia batches. Use for scoped original-route upgrades and new encyclopedia entities with source-bound copy, link and redirect checks, and local acceptance.
---

# 费马四大核心百科

以仓库 AGENTS.md 和当次授权定范围。区分本地候选、生产上线与搜索索引。

## 三角色流水线

1. **Context Builder** 核对 `core-encyclopedia-kb/manifest.json`、`terminology/trilingual-glossary.v1.json`、`citations/authoritative-sources.v1.json`、现行题本和仓内职业/CMS 源。给每位作者实体、三语锁词、来源定位和差异化情境范围。
2. **Authoring Subagents** 按象限或子组并行。每人只写指派实体的 `zh / zh-TW / en`。逐语以读者语境写作，台湾用原生心理及职涯用词。每页有可辨认的情境、控制变量和后续动作。
3. **Skeptical QA Subagent** 接收冻结字节、原始来源和验收范围，以独立上下文逐条核查六条硬律并出报告。使用正式 `fm_independent_reviewer`，`fork_turns=none`，不给作者对话、自评或预期结论。修稿后交新冻结候选复核。

## 六条硬律

1. 原址无损叠加。霍兰德保留全部精确与相关职业，九型保留 `getEnneagramPublicContentAsset` 所有既有章节及审校状态。
2. 同页 FAQ 问句不得等于 CB 标题，答案不得与 CB 正文共享 26 个连续字元。跨实体逐篇检查情境、步骤、问答和语义重复。
3. modularComparisons、BLS、O*NET 或 PSDN 已可核的字段实填并带口径。缺失项保留 Unknown 和查证原因。
4. 荣格 48 题区分 C. G. Jung《CW 9i》原典、Carol S. Pearson 1991 与 Mark & Pearson 2001 的现代应用。荣格与九型只用反思卡，禁用职业适配及薪资卡。九型 105 题的侧翼仅为相邻两翼假设，第二高分不能直接判翼。
5. 中文年份和题量使用阿拉伯数字与空格。正典互返使用 `zh-CN`、`zh-TW`、`en` 和指向英文的 `x-default`。
6. 390×844 双态验收要求 `ctaBottom <= cookieBannerTop - 12px`。一个 SSR `@graph`，荣格、九型和霍兰德画像无 `Dataset`，运行时职业详情 API 命中 0。

在仓库根以仓库指定的 Node 24 运行 `node .agents/skills/fermatmind-core-encyclopedia/scripts/lint-encyclopedia-batch.mjs`。可选 `--base <git-ref>` 核对基线保留，`--browser <browser-verification.json>` 读取本地生产预览证据。冻结候选后按 [防退化验收](references/anti-regression-invariants.md) 完成独立审稿、生产模式 Playwright、构建与聚焦契约。静态检查只证明可机械验证的字段。
