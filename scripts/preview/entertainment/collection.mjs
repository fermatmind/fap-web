// Run against the local standalone build. This index has no application route.
import { createServer } from "node:http";
import { existsSync, createReadStream } from "node:fs";
import { json, tools, out } from "./compile.mjs";

const { groups, expandedLanguages, collectionEntry, pilots, register } =
  await tools();
const inventory = register(json(process.env.ENT_INVENTORY).tests);
const labels = [
  "原型匹配",
  "量表与方向",
  "知识练习",
  "特殊计分",
  "数据录入",
  "角色样卡",
  "其他原型",
  "其他问卷",
  "计算器",
  "政治主题",
  "独立玩法",
  "七宗罪扩展语",
];
const entries = [];
for (const [i, slugs] of [
  ...Object.values(groups),
  ["seven-sins-virtues-test"],
].entries()) {
  for (const slug of slugs) {
    const item = inventory.get(slug);
    const languages = i === 11 ? expandedLanguages : ["zh", "zh-TW", "en"];
    if (
      !item ||
      slug in pilots ||
      languages.some((lang) => !collectionEntry(slug, lang))
    )
      throw Error(slug);
    entries.push([slug, item.name, i, languages]);
  }
}
if (
  entries.length !== 103 ||
  entries.reduce((a, x) => a + x[3].length, 0) !== 320
)
  throw Error("Unexpected preview scope");
const html = (
  status,
) => `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>FermatMind · 娱乐测试联合预览</title>
<style>*{box-sizing:border-box}body{margin:0;background:#f8f7f2;color:#172844;font:16px/1.6 system-ui,sans-serif}header{background:#142841;color:white;padding:38px max(5%,calc((100% - 1100px)/2))}h1{font-size:clamp(26px,4vw,44px);margin:6px 0 12px;letter-spacing:-.04em}header small{color:#ffd679;letter-spacing:.1em;font-weight:bold}main{margin:0 auto;width:min(90%,1100px)}section{display:flex;flex-wrap:wrap;gap:8px;padding:20px 0;background:#f8f7f2;position:sticky;top:0}article{display:grid;align-items:center;grid-template-columns:1fr auto;gap:14px;border-bottom:1px solid #d9e0df;padding:18px 0}h2{margin:0;font-size:18px}code{font-size:13px;color:#607180;overflow-wrap:anywhere}a,input,select{color:inherit;font:inherit;padding:9px 12px;border:1px solid #c8d2d4;border-radius:10px;background:white}input{flex:1;min-width:140px}a{text-decoration:none;display:inline-flex;gap:6px;align-items:center}a:hover{background:#ffdf80}a b{color:#097661}nav{display:flex;gap:6px;flex-wrap:wrap;max-width:460px}#count{color:#496477}small{font-size:13px;color:#587080}@media(max-width:700px){article{grid-template-columns:1fr}section{position:static}}.pair{display:flex;flex-direction:column;gap:4px}.pair a{justify-content:center}button{cursor:pointer;border:0;background:#e4edeb;border-radius:8px;padding:8px;color:#124c43;font:600 13px system-ui}dialog{border:0;border-radius:18px;padding:20px;max-width:96vw;background:#f8f7f2;color:#132448}dialog::backdrop{background:#112341bf}.bar{display:flex;align-items:center;flex-wrap:wrap;gap:8px}.bar strong{margin-inline-end:auto}.shots{display:flex;gap:12px;align-items:flex-start;overflow:auto;max-width:88vw}.shots figure{margin:12px 0 0;flex:1;min-width:260px}.shots img{display:block;width:100%;margin-top:8px;border-radius:10px}.shots:not(.desktop) figure{max-width:355px}.shots.desktop{display:grid;grid-template-columns:minmax(0,1fr);width:min(88vw,1150px)}.shots.desktop figure{min-width:0}.bar button[aria-pressed=true]{background:#132448;color:white}dialog a{padding:4px 10px;font-size:14px}</style>
<header><small>FERMATMIND　/　LOCAL　V1.3</small><h1>娱乐测试联合预览</h1>102 款三语 · 七宗罪 14 语　/　320 个主测入口</header>
<main><section><input type=search placeholder="查找测试名称或 slug"><select id="group"><option value="">全部玩法</option></select><select id="locale"><option value="">全部语言</option></select><select id="state"><option value="">全部状态</option><option value="ok">已通过</option><option value="pending">待核对</option></select></section><p id=count></p><div id=list></div></main>
<dialog><div class="bar"><strong></strong><select id="area" aria-label="对照区块"><option value="updated">首屏</option><option value="panel">常见问题</option><option value="finish">底部转化区</option></select><button>360</button><button>390</button><button>1440</button><a target="_blank" rel="noopener">打开新版 ↗</a><button id="close">关闭</button></div><div class="shots"></div></dialog>
<script>
function compare(slug,lang,title,href){
 const box=document.querySelector("dialog"),shots=box.querySelector(".shots");
 box.querySelector("strong").textContent=title+" · "+lang;
 box.querySelector("a").href=href;
 const tabs=box.querySelectorAll("button:not(#close)");
 const area=box.querySelector("#area"); let current=390; area.onchange=()=>load(current);
 function load(width){current=width;
 shots.replaceChildren();shots.classList.toggle("desktop",width===1440);
 for(const tab of tabs)tab.setAttribute("aria-pressed",String(+tab.textContent===width));
 const views=[["心理年龄母版",area.value+"/"+(["zh","zh-TW"].includes(lang)?lang:"en")+"-mental-age"],["新版",area.value+"/"+lang+"-"+slug]];
 if(area.value==="updated")views.splice(1,0,["改造前","prior/"+lang+"-"+slug]);
 for(const [label,path] of views){
 const fig=document.createElement("figure"),pic=document.createElement("img");fig.textContent=label;pic.src="/"+path+"-"+width+".jpg";pic.alt=label;fig.append(pic);shots.append(fig)
 }
 shots.scrollLeft=0
 }
 for(const t of tabs)t.onclick=()=>load(+t.textContent);
 box.querySelector("#close").onclick=()=>box.close();
 load(390);box.showModal()
}
</script>
<script>
const items=${JSON.stringify(entries).replaceAll("<", "\\u003c")},groups=${JSON.stringify(labels)},states=${JSON.stringify(status).replaceAll("<", "\\u003c")};
const [search,g,l,v]=document.querySelectorAll("main input, main select");
groups.forEach((x,i)=>g.add(new Option(x,i)));
const names={"zh":"简中","zh-TW":"繁中",en:"EN",es:"西语",pt:"葡语",de:"德语",fr:"法语",it:"意语",id:"印尼语",tr:"土耳其语",pl:"波兰语",ja:"日语",ko:"韩语",th:"泰语",vi:"越南语",ru:"俄语",ar:"阿语"};
Object.entries(names).forEach(([key,label])=>l.add(new Option(label,key)));
function draw(){
const list=document.querySelector("#list");list.replaceChildren();let total=0,passed=0;
for(const [slug,title,i,langs] of items){
 if((g.value&&+g.value!==i)||!(slug+" "+title).toLowerCase().includes(search.value.trim().toLowerCase()))continue;
 const row=document.createElement("article"),nav=document.createElement("nav"),text=document.createElement("div");
 for(const lang of langs){
 const ok=states[lang+"-"+slug]===true;
 if((l.value&&lang!==l.value)||(v.value&&ok!==(v.value==="ok")))continue;
 const a=document.createElement("a");a.href="http://127.0.0.1:4391/"+lang+"/tests/explore/"+slug;a.target="_blank";a.rel="noopener";a.textContent=names[lang];a.title=ok?"已通过":"待核对";if(ok){const b=document.createElement("b");b.textContent="✓";a.append(b);passed++}const pair=document.createElement("div");pair.className="pair";const compareBtn=document.createElement("button");compareBtn.textContent="视觉对照";compareBtn.onclick=()=>compare(slug,lang,title,a.href);pair.append(a,compareBtn);nav.append(pair);total++;
 }
 if(!nav.childElementCount)continue;
 for(const [tag,t] of [["small","W"+String(i+1).padStart(2,"0")+"　"+groups[i]],["h2",title],["code",slug]]){const x=document.createElement(tag);x.textContent=t;text.append(x)}
 row.append(text,nav);list.append(row);
}
document.querySelector("#count").textContent=list.childElementCount+" 款 · "+total+" 页　/　✓ "+passed+" 页已通过本地检查";
}
document.addEventListener("input",draw);draw()
</script></html>`;
const shots = new Set([
  ...entries.flatMap(([slug, , , langs]) =>
    langs.map((lang) => lang + "-" + slug),
  ),
  ...["zh", "zh-TW", "en"].map((l) => l + "-mental-age"),
]);
createServer((req, res) => {
  const image = /^\/(prior|updated|panel|finish)\/([a-zA-Z0-9-]+)-(360|390|1440)\.jpg$/.exec(
    req.url ?? "",
  );
  if (
    req.headers.host === "127.0.0.1:4392" &&
    image &&
    shots.has(image[2]) &&
    existsSync(out + image[0])
  ) {
    res.writeHead(200, {
      "content-type": "image/jpeg",
      "cache-control": "no-store",
      "x-robots-tag": "noindex, nofollow",
    });
    createReadStream(out + image[0]).pipe(res);
    return;
  }
  if (req.headers.host !== "127.0.0.1:4392" || req.url !== "/") {
    res.writeHead(404);
    res.end();
    return;
  }
  const path = out + "/verified.json";
  res.writeHead(200, {
    "content-type": "text/html;charset=utf-8",
    "cache-control": "no-store",
    "x-robots-tag": "noindex, nofollow",
  });
  res.end(html(existsSync(path) ? json(path) : {}));
}).listen(4392, "127.0.0.1");
