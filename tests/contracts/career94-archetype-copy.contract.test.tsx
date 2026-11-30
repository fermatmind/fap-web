import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { loadArchetypePreview, loadPreviewPreset } from "@/app/(localized)/[locale]/career/assessment/preview-v2/previewData";
import copy from "@/content/career94/archetype-copy.zh-CN.json";
import registry from "@/content/career94/archetypes-registry.json";
import { getReportPortrait, reportChrome } from "@/content/career94/report-copy";
import { InterestOverview } from "@/components/career/result-v2/ReadingChapters";
import { ProtectedPreview } from "@/components/career/result-v2/ProtectedPreview";
import { getArchetypeCopy } from "@/content/career94/archetypeCopy";
import { Portrait, PortraitHero } from "@/components/career/result-v2/ReadingPortrait";

const fields = ["headline", "subhead", "drive_note", "style_note", "reality_hint"] as const;
const existing = ["IR_focus", "CI_focus", "flat_mid", "protected"];
const portraitFields = ["portrait", "tension_note"] as const;
const normalize = (text: string) => text.replace(/[\p{P}\p{S}\s]/gu, "");
const trigrams = (text: string) => new Set([...text].slice(2).map((_, index) => text.slice(index, index + 3)));
const banned = /0[–—-]100则是|兴建能否|可以免去逐一告知试做|可见支持他人的直接沟通场景|命中注定|天生就适合|包录用|保证录用|保证高薪|必拿录用|[0-9０-９]\s*[%％]/u;
const phaseBound = /转行|转型|毕业|在校|应届|初入职|求职|换工作|离职/u;
const independent = /独立|独自|自己|单独|完整|集中|一对一|整段|整块|连续|不被打断|无打断|不被打扰|专注|一次只|安静|关掉|暂停零碎|冻结输入|一次整理/u;
const coordinated = /分工|共同|当场|会上|轮换|轮流|一起|合看|合并|合验|合流|交换|短会|实时|交叉|例会|共享|互换|同步|两方|当天|现场|短轮次/u;

// Each ordered core names a different primary deliverable, checked in the title and the task scene.
const delivery: Record<string, readonly [RegExp, RegExp]> = {
  RI: [/调通|试通/u, /跑通的结果|正式交付/u],
  IR: [/弄清楚.*动手验证|复现实验/u, /条件的版本|相反结果/u],
  RA: [/上手的版本|顺手使用/u, /同一个任务试两种布置|人多的地方/u],
  AR: [/构想.*能试|围着原型/u, /改画面或顺序|先让人看到哪一步/u],
  RS: [/别人能接|现场步骤/u, /动作单独录下来|修改摆放和指引/u],
  SR: [/练成自己会做|带下一位独立上手/u, /再只示范那一步|轮流教下一位/u],
  RE: [/跑通的演示|试用.*一起看/u, /演示原来卡在哪|真实材料跑一次/u],
  ER: [/谈下一次.*试点|试用意向/u, /确认范围和时间|谈妥先在哪儿试/u],
  RC: [/复现的步骤|通过同一轮验收/u, /调过的设定|交换样例/u],
  CR: [/规程|验收单/u, /检查表|同一张表/u],
  IA: [/证据图|证据墙/u, /操作录像|原始片段.*区分/u],
  AI: [/一页长图|数据展板/u, /一页长图.*阅读顺序|数据展板.*试读|试读数据展板/u],
  IS: [/诊断简报|一线.*查到根/u, /一页说明|共用问题单/u],
  SI: [/拿得走的反馈|下一次能试的反馈/u, /下一次就能用的提醒|下次任务里试的改动/u],
  IE: [/方案.*反转|可验证的判断/u, /成本会翻转|不一致的订单/u],
  EI: [/悬着的决定谈下来|谁来推动试点/u, /可接受的条件|定出范围和负责人/u],
  IC: [/周报.*差异|有出处的分析/u, /可复算底表|差异来自/u],
  CI: [/说得清的秩序|字段字典/u, /例外页|放到字典旁/u],
  AS: [/画进手册|服务手册/u, /一页手册|用成品找下一步/u],
  SA: [/改成小练习|可以练的动作/u, /贴近他经历|共同试两种练法/u],
  AE: [/复述的话|创意提案/u, /两组号召语|短稿/u],
  EA: [/换取同意|主张变成共同决定/u, /小范围试行|由谁启动/u],
  AC: [/刊物|版式/u, /跨页|样页/u],
  CA: [/有来路的清楚版本|一条归档线/u, /按来源和用途排出目录|试用同一套命名/u],
  SE: [/接到一项可用的资源|反复求助/u, /能接手的人谈明可给的帮助|一起走一次转介/u],
  ES: [/争取一份.*支持|争取来的支持/u, /具体的资源请求|资源方、执行方/u],
  SC: [/还在等的回复|也不用重讲/u, /最想确认的那一件事|回信方式/u],
  CS: [/一眼找到未完事项|口头提醒落进/u, /值班台账|接班员按清单回述/u],
  EC: [/谈成的合作|讨论过的每项合作/u, /请对方签认|现场敲定/u],
  CE: [/对账表|同一张台账/u, /项目对账表|变更台账/u],
};

describe("Career94 standalone portrait copy", () => {
  const ids = registry.entries.map(entry => entry.id);

  it("covers 75 ready portraits with complete, unique, bounded copy and the original illustration statuses", () => {
    expect(ids).toHaveLength(75);
    expect(Object.keys(copy.entries).sort()).toEqual([...ids].sort());
    for (const field of ["headline", "drive_note"] as const) {
      const texts = ids.map(id => normalize(getArchetypeCopy(id)[field]));
      expect(new Set(texts).size).toBe(75);
      const grams = texts.map(trigrams);
      for (let left = 0; left < grams.length; left++) {
        for (let right = left + 1; right < grams.length; right++) {
          const shared = [...grams[left]].filter(part => grams[right].has(part)).length;
          if (shared / Math.min(grams[left].size, grams[right].size) >= 0.65) {
            throw new Error(`${field} content is too similar: ${ids[left]} / ${ids[right]}`);
          }
        }
      }
    }
    for (const entry of registry.entries) {
      const variant = getArchetypeCopy(entry.id);
      expect(Object.keys(variant).sort(), entry.id)
        .toEqual([...fields, ...portraitFields, ...(existing.includes(entry.id) ? ["core_objects", "traits"] : [])].sort());
      for (const field of fields) {
        expect(variant[field].trim(), `${entry.id} ${field}`).not.toBe("");
        expect(normalize(variant[field]), `${entry.id} ${field}`).not.toMatch(banned);
        expect(variant[field], `${entry.id} ${field}`).not.toMatch(banned);
      }
      expect(normalize(variant.headline).length, entry.id).toBeGreaterThanOrEqual(12);
      expect(normalize(variant.headline).length, entry.id).toBeLessThanOrEqual(22);
      expect(variant.drive_note.match(/[。！？]/gu)?.length, entry.id).toBeLessThanOrEqual(2);
      expect(variant.subhead.match(/[。！？]/gu), entry.id).toHaveLength(1);
      expect(variant.reality_hint.match(/[。！？]/gu), entry.id).toHaveLength(1);
      expect(entry.copy_status).toBe("ready");
      expect(entry.illustration_status).toBe(entry.id === "IR_focus" ? "ready" : "pending");
    }
  });

  it("requires distinct, complete and stage-neutral copy across all 75 portraits", () => {
    const coreIds = ids.filter(id => /^[RIASEC][RIASEC]?_(focus|collab)$/.test(id));
    const seen = new Map<string, string>();
    expect(coreIds).toHaveLength(72);
    for (const axis of ["R", "I", "A", "S", "E", "C"]) expect(coreIds.filter(id => id.startsWith(axis))).toHaveLength(12);

    for (const id of ids) {
      const variant = getArchetypeCopy(id);
      const length = normalize(variant.headline).length;
      expect(length, id).toBeGreaterThanOrEqual(12);
      expect(length, id).toBeLessThanOrEqual(20);
      expect(variant.headline, id).not.toMatch(/把问题做好|先试一条路径|注定|测出你是/u);
      expect(variant.reality_hint, id).not.toMatch(phaseBound);
      for (const field of ["subhead", "drive_note", "style_note", "reality_hint"] as const) {
        const text = variant[field];
        const sentences = text.match(/[^。！？]+[。！？]/gu) ?? [];
        expect(sentences, `${id} ${field}`).toHaveLength(field === "drive_note" ? 2 : 1);
        expect(sentences.join(""), `${id} ${field}`).toBe(text.trim());
        expect(text, `${id} ${field}`).not.toMatch(/[，、。！？]{2}|[，、。！？]\s+[，、。！？]/u);
      }
      for (const field of ["headline", "drive_note", "style_note"] as const) {
        for (const sentence of variant[field].split(/[。！？]/u).filter(Boolean).map(normalize)) {
          expect(seen.has(sentence), `${id} ${field} duplicates ${seen.get(sentence)}`).toBe(false);
          seen.set(sentence, id);
        }
      }
    }
    expect(seen.size).toBe(300);
  });

  it("distinguishes the primary deliverable and the secondary contribution in reciprocal portraits", () => {
    const centers = {
      RI: [/能运行|接着用的成果/u, /查证|观察/u],
      IR: [/原因的解释|故障解释/u, /检验|验证/u],
      RA: [/原型.*上手|不同场景用的原型/u, /形态/u],
      AR: [/怎样理解和使用|什么体验/u, /原型/u],
      IA: [/有依据的解释|可检验的判断/u, /构图|证据墙/u],
      AI: [/视觉稿|展板/u, /查证|研究/u],
      SE: [/具体的人需要|求助的人能继续/u, /争取|资源/u],
      ES: [/组织承诺|资源承诺/u, /服务/u],
      SC: [/确定的回应|连续的支持/u, /记录/u],
      CS: [/交接记录|交接事项/u, /接手人|回述/u],
      EC: [/兑现合作|认领任务/u, /条款|同一份记录/u],
      CE: [/可复核的对账表|可追查的台账/u, /请各方|现场确认/u],
    } as const;
    for (const [core, [outcome, supporting]] of Object.entries(centers)) {
      for (const mode of ["focus", "collab"]) {
        const id = `${core}_${mode}`;
        const { subhead } = getArchetypeCopy(id);
        expect(subhead, id).toMatch(outcome);
        expect(subhead, id).toMatch(supporting);
      }
    }
    expect(getArchetypeCopy("IA_focus").headline).toMatch(/矛盾.*证据图/u);
    expect(getArchetypeCopy("IA_focus").style_note).toMatch(/独自.*每条连线.*出处/u);
    expect(getArchetypeCopy("IA_collab").headline).toMatch(/几组.*证据墙/u);
    expect(getArchetypeCopy("IA_collab").style_note).toMatch(/轮流.*共同/u);
  });

  it("checks all 15 reciprocal pairs for different deliverables and both modes for different ways of working", () => {
    const directed = registry.entries.filter(entry => entry.work_mode === "focus" && entry.interest_core?.length === 2);
    expect(directed).toHaveLength(30);
    expect(Object.keys(delivery)).toHaveLength(30);
    const reciprocal = new Set<string>();
    for (const { interest_core } of directed) {
      const code = interest_core!.join("");
      const reverse = [...code].reverse().join("");
      reciprocal.add([...code].sort().join(""));
      for (const mode of ["focus", "collab"] as const) {
        const variant = getArchetypeCopy(`${code}_${mode}`);
        const opposite = getArchetypeCopy(`${reverse}_${mode}`);
        expect(variant.headline, code).toMatch(delivery[code][0]);
        expect(variant.drive_note, code).toMatch(delivery[code][1]);
        expect(opposite.headline, reverse).not.toMatch(delivery[code][0]);
        expect(opposite.drive_note, reverse).not.toMatch(delivery[code][1]);
      }
    }
    expect(reciprocal.size).toBe(15);
    for (const entry of registry.entries.filter(item => item.work_mode === "focus")) {
      const focus = getArchetypeCopy(entry.id);
      const collab = getArchetypeCopy(entry.id.replace("_focus", "_collab"));
      expect(focus.style_note, entry.id).toMatch(independent);
      expect(collab.style_note, entry.id).toMatch(coordinated);
      expect(normalize(focus.style_note), entry.id).not.toEqual(normalize(collab.style_note));
    }
    for (const id of ["flat_high", "flat_mid"]) {
      expect(getArchetypeCopy(id).subhead).toMatch(/节奏|搭档方式.*恢复时间/u);
      expect(getArchetypeCopy(id).headline).toMatch(/两件|两次|尝过不同的做法/u);
    }
    expect(getArchetypeCopy("flat_high").subhead).toMatch(/节奏.*现实底线/u);
    expect(getArchetypeCopy("flat_mid").drive_note).toMatch(/短|简短/u);
    expect(getArchetypeCopy("protected").style_note).toMatch(/不必安排|想停就停/u);
    for (const id of [...ids.filter(id => id.startsWith("R")), "IR_focus", "AR_focus", "AR_collab"]) {
      expect(fields.map(field => getArchetypeCopy(id)[field]).join(""), id)
        .not.toMatch(/传送带|裁纸机|限位块|支架检具|导向件|样机|纸模|展台/u);
    }
  });

  it("renders the new portrait layout for all 75 identities from the real preview classifier", async () => {
    for (const field of portraitFields) {
      expect(new Set(ids.map(id => normalize(getArchetypeCopy(id)[field]))).size).toBe(ids.length);
    }
    for (const id of ids) {
      const report = await loadArchetypePreview(id);
      if (!report || report.kind === "free") throw new Error(`Missing report ${id}`);
      expect(report.kind, id).toBe(id === "protected" ? "protected" : "deep");
      const copy = getArchetypeCopy(id);
      expect(copy.portrait.match(/[。！？]/gu)?.length, id).toBeGreaterThanOrEqual(2);
      expect(copy.portrait.match(/[。！？]/gu)?.length, id).toBeLessThanOrEqual(3);
      expect(copy.tension_note.match(/[。！？]/gu)?.length, id).toBeGreaterThanOrEqual(1);
      expect(copy.tension_note.match(/[。！？]/gu)?.length, id).toBeLessThanOrEqual(2);
      for (const field of portraitFields) {
        expect(copy[field], id).not.toMatch(phaseBound);
        expect(copy[field], id).not.toMatch(banned);
      }
      if (existing.includes(id)) {
        expect(copy.traits).toHaveLength(4);
        expect(new Set(copy.traits).size).toBe(4);
        expect(copy.core_objects?.trim()).toBeTruthy();
      }
      const html = renderToStaticMarkup(report.kind === "protected" ? <div id="chapter-1" data-archetype={id}><PortraitHero id={id} title="留一点余力" shape={report.shape} /></div> :
        <Portrait report={report} actions={null} />);
      const chapter = new DOMParser().parseFromString(html, "text/html").querySelector("#chapter-1")!;
      expect(chapter.getAttribute("data-archetype"), id).toBe(id);
      expect(chapter.querySelector('[data-portrait-schema="portrait"]'), id).not.toBeNull();
      for (const field of portraitFields) expect(chapter.textContent, id).toContain(copy[field]);
      expect(chapter.querySelector("img, [data-archetype-placeholder]")).toBeNull();
      expect(chapter.querySelectorAll("h1")).toHaveLength(1);
      expect(chapter.textContent).not.toContain(copy.headline);
      expect(chapter.textContent).not.toContain(copy.drive_note);
      if (copy.core_objects) expect(chapter.textContent).not.toContain(copy.core_objects);
      expect(chapter.querySelector('[aria-label="本次靠前的三项兴趣"], [aria-label="本次画像特质"]')).toBeNull();
      expect(chapter.children).toHaveLength(1);
      expect(chapter.textContent).not.toMatch(/\d+\.\d+/u);
    }
    expect(loadArchetypePreview("arbitrary")).toBeUndefined();
  });

  it.each(["zh-TW", "en"] as const)("renders every %s profile and keeps recovery separate", async locale => {
    const renderedNarratives = new Set<string>();
    for (const id of ids) {
      const report = await loadArchetypePreview(id);
      if (!report || report.kind === "free") throw new Error(`Missing report ${id}`);
      const markup = report.kind === "protected"
        ? renderToStaticMarkup(<ProtectedPreview report={report} locale={locale} />)
        : renderToStaticMarkup(<Portrait report={report} locale={locale} />);
      const doc = new DOMParser().parseFromString(markup, "text/html");
      const chapter = doc.querySelector("#chapter-1")!;
      expect(chapter.getAttribute("data-archetype"), id).toBe(id);
      expect(chapter.textContent, id).toContain(reportChrome[locale].title);
      if (locale === "en") expect(chapter.textContent, id).not.toMatch(/\p{Script=Han}/u);
      const narrative = chapter.querySelector('[data-chapter-copy="portrait"]')?.textContent;
      expect(narrative?.trim(), id).toBeTruthy();
      renderedNarratives.add(narrative!);
      if (report.kind === "deep") {
        const copy = getReportPortrait(locale, id, report.archetype.name_zh);
        expect(chapter.querySelector("h1")?.textContent, id).toBe(copy.title);
        expect(chapter.textContent, id).toContain(copy.tension_note);
      } else {
        expect(doc.querySelectorAll('[data-protected-report] > section')).toHaveLength(4);
        expect(doc.querySelector("button, #reading-action-kit, [data-portrait-cross-signal]")).toBeNull();
      }
    }
    expect(renderedNarratives.size).toBe(75);
  });

  it("keeps the complete interest scores and codes identical across display languages", async () => {
    for (const id of ["IR_focus", "RI_collab", "flat_high", "flat_mid"]) {
      const report = await loadArchetypePreview(id);
      if (report?.kind !== "deep") throw new Error(`Missing report ${id}`);
      const overview = (locale: "zh" | "zh-TW" | "en") => new DOMParser().parseFromString(
        renderToStaticMarkup(<InterestOverview report={report} locale={locale} />), "text/html",
      );
      const scores = (doc: Document) => [...doc.querySelectorAll('li[data-dimension] strong')].map(node => node.textContent);
      const code = (doc: Document) => doc.querySelector("[data-interest-code]")?.textContent;
      const source = overview("zh");
      for (const locale of ["zh-TW", "en"] as const) {
        const translated = overview(locale);
        expect(scores(translated), id).toEqual(scores(source));
        expect(code(translated), id).toBe(code(source));
        expect(translated.body.textContent, id).not.toEqual(source.body.textContent);
        if (locale === "en") expect(translated.body.textContent, id).not.toMatch(/\p{Script=Han}/u);
      }
    }
  });

  it("explains the distinction between practical interest and a desk preference only when both inform the portrait", async () => {
    const report = await loadPreviewPreset(0, true);
    if (report.kind !== "deep") throw new Error("Expected deep report");
    const renderPortrait = (physical_activity: number | null) => renderToStaticMarkup(<Portrait
      report={{ ...report, answers: { ...report.answers, style: { ...report.answers.style, physical_activity } } }}
      actions={null} />);
    expect(renderPortrait(35)).toContain("选岗时，分清两种实操");
    expect(renderPortrait(35.01)).not.toContain("data-portrait-cross-signal");
    expect(renderPortrait(null)).not.toContain("data-portrait-cross-signal");
    for (const id of ["A_focus", "flat_high"]) {
      const candidate = await loadArchetypePreview(id);
      if (candidate?.kind !== "deep") throw new Error(`Missing report ${id}`);
      expect(candidate.interest.R).toBeGreaterThanOrEqual(65);
      expect(candidate.answers.style.physical_activity).toBeLessThanOrEqual(35);
      expect(renderToStaticMarkup(<Portrait report={candidate} actions={null} />))
        .not.toContain("data-portrait-cross-signal");
    }
  });
});
