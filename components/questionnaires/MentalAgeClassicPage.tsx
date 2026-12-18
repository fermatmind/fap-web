import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import type { Locale } from "@/lib/i18n/locales";
import type { Questionnaire } from "@/lib/questionnaires/types";
import Image from "next/image";
import catalog from "./mental122/catalog.json";
import spec from "./mental122/spec.json";
import { Page as MentalLanding } from "@/components/entertainment/landing/products/mental";
import { mainUrl, supportingPages } from "@/components/entertainment/landing/product";
import { pilots } from "@/components/entertainment/landing/registry";
import { Mental122 } from "./mental122/Mental122";



export function MentalAgeClassicPage({quiz,locale,take=false,guide=false, atlas, traditionalCopy }:{quiz:Questionnaire;locale:Locale;take?:boolean;guide?:boolean; atlas?: React.ReactNode; traditionalCopy?: (text: string) => string }) {
  const displayLocale = traditionalCopy ? "zh-TW" : locale;

 const path=`/${displayLocale}/tests/explore/mental-age`,profile=quiz.profiles[0];
 if(!guide && !take && (displayLocale==="zh"||displayLocale==="zh-TW"||displayLocale==="en")){
   const link=supportingPages("mental-age",displayLocale,pilots["mental-age"]).find(x=>x.kind==="legacy");
   return <MentalLanding data={{live:true,lang:displayLocale,take:false,guide:link?.href??null,canonical:mainUrl(displayLocale,quiz.slug),slug:quiz.slug,version:quiz.version,kind:quiz.kind,code:quiz.code,source:{formCode:quiz.source.formCode}}}/>;
 }
 if(!guide) return <Mental122 locale={displayLocale} take={take} tracking={{slug:quiz.slug,version:quiz.version,kind:quiz.kind,code:quiz.code,source:{formCode:quiz.source.formCode}}} />;
 const index = displayLocale === "en" ? 2 : displayLocale === "zh-TW" ? 1 : 0;
 const t = (text:string) => text.split("|")[index];
 const sections = [
   ["meaning","怎样读这张卡？|怎麼看這張卡？|Reading your card",
   "先看数字，再看动物和称号。40 岁的“平衡大师”一边举铁一边吃蛋糕。你可以喜欢这个笑点，也可以回到答题明细，看看自己在哪些事上更随性。|先看數字，再看動物和稱號。40 歲的「平衡大師」一邊舉啞鈴一邊吃蛋糕。笑過之後，不妨翻翻作答明細，看看自己在哪些事上比較隨興。|Start with the number, then the animal and its title. At 40, the Balance Pro finds room for both weights and cake. Look through your answers to see where you leave room for spontaneity."],
   ["arithmetic","30 题如何计分？|30 題怎麼計分？|How the 30 answers are scored",
   "每题五档，按题目方向计 0–4 分。第 1 题选“非常同意”得 0 分，第 2 题同样选“非常同意”得 4 分。中立始终得 2 分。|每題五個選項，依題目方向計 0–4 分。第 1 題選「非常同意」得 0 分，第 2 題同樣選「非常同意」得 4 分。中立一律得 2 分。|Each question scores 0–4. Strongly agree gives 0 points on question 1 and 4 points on question 2. Neutral always gives 2 points."],
   ["examples","全选中立会怎样？|全部選中立會怎樣？|What if I always pick neutral?",
   "12 道节奏题共 24 分，另外 18 题共 36 分。加权总分为 (24 × 33 + 36 × 28) ÷ 30 = 60。查下表，60 分对应 40 岁。|12 道節奏題共 24 分，另外 18 題共 36 分。加權總分為 (24 × 33 + 36 × 28) ÷ 30 = 60。對照下表，60 分對應 40 歲。|The 12 pace questions give 24 points and the other 18 give 36. The weighted score is (24 × 33 + 36 × 28) ÷ 30 = 60. In the table, 60 points maps to age 40."],
   ["situations","为什么朋友和我同岁？|為什麼朋友跟我同歲？|Why did we get the same age?",
   "你可能会提前订车票，却喜欢到了再找餐馆。朋友的安排刚好相反。不同答案可能得到相同的加权总分，不同分数也可能换算到同一岁。|你可能會先訂車票，到了再找餐廳。朋友的安排剛好相反。不同答案可能得到相同的加權總分，不同分數也可能換算成同一歲。|You book the train ahead but choose a restaurant on arrival. A friend does the reverse. Different answers can give the same score, and nearby scores can round to the same age."],
   ["counterexamples","数字越大越成熟吗？|數字越大越成熟嗎？|Does older mean more mature?",
   "提前规划也许只是因为这周很忙。这里的岁数只概括这次的日常偏好，不能用来判断成熟度、智力或心理健康。|事先規劃也許只是因為這週很忙。這裡的歲數只概括這次的日常偏好，不能用來判斷成熟度、智力或心理健康。|Planning ahead might just mean you have a busy week. This playful age sums up everyday preferences. It cannot assess maturity, intelligence or mental health."],
   ["comparison","年龄差怎么算？|年齡差怎麼算？|How to read the age gap",
   "用卡片年龄减去实际年龄。比如测出 40 岁，选填 35 岁，相差 +5 岁。实际年龄不参与计分，不填也能看完整结果。|用圖卡年齡減去實際年齡。假如測出 40 歲，填入 35 歲，就相差 +5 歲。實際年齡不影響計分，不填也能看完整結果。|Subtract your actual age from your card age. A card age of 40 and an actual age of 35 give a gap of +5 years. Skip this optional comparison for the same full result."],
   ["action","怎样让朋友猜？|怎麼讓朋友猜？|How to play with friends",
   "先保存问号卡发给朋友，等大家猜完再发答案卡。实际年龄和年龄差都不会出现在导出的图片或配文里。|先把問號卡存下來傳給朋友，等大家猜完再傳答案卡。實際年齡和年齡差都不會出現在匯出的圖卡或貼文裡。|Save the mystery card first. Once everyone guesses, send the answer card. Your real age and age gap stay off both the downloads and the captions."],
   ["method","下次会不同吗？|下次會不同嗎？|Can my result change?",
   "换个周末再做一次，看看哪几题改了答案。同样的 30 个选择总会得到同一个年龄，换一句分享金句也不会改变分数。|換個週末再做一次，看看哪幾題換了答案。同樣的 30 個選擇總會得到同一個年齡，更換分享短句也不會改變分數。|Try again on another weekend and compare your choices. Identical answers always give the same age. Changing the caption leaves your score alone."],
 ];
 const [pace, anchors] = spec as [number[],number[][]];
 const faq = sections.slice(3);
 return <main className="mx-auto max-w-4xl px-5 py-12 text-slate-900" data-mental-age-classic-public data-mental-age-result-reading="true">
   <Link className="font-semibold text-blue-800 underline" href={path+"#take-test"}>← {t("返回心理年龄测试|回到心理年齡測驗|Back to the mental age test")}</Link>
   <h1 className="mt-6 text-4xl font-bold leading-tight">{profile.title[locale]}</h1>
   <section id="mental-age-sample" className="my-8 flex flex-wrap items-center gap-5 rounded-3xl bg-[#132448] p-7 text-white">
     <Image unoptimized src={catalog.art[40][0] as string} alt="" width={145} height={145}/>
     <div><p>{t("结果示例 · 全选中立|結果範例 · 全選中立|Sample result · All neutral")}</p>
     <p className="my-2 text-3xl font-bold text-amber-200">40{t(" 岁| 歲| years")} · {catalog.rows[39][index][0]}</p>
     <p>{catalog.rows[39][index][1].replace("|"," ")}</p></div>
   </section>
   {sections.map(([id,q,a])=><section key={id} id={"report-"+id} className="my-8 scroll-mt-24">
     <h2 className="text-2xl font-semibold">{t(q)}</h2><p className="mt-3 leading-8 text-slate-700">{t(a)}</p>
     {id==="arithmetic"&&<p id="questionnaire-method" className="mt-3 rounded-xl bg-blue-50 p-4 leading-7">{t("节奏题题号|節奏題題號|Pace questions")} · {pace.join(", ")}<br/>{t("加权总分 =（节奏题小计 × 33 + 其余题小计 × 28）÷ 30|加權總分 =（節奏題小計 × 33 + 其餘題小計 × 28）÷ 30|Weighted score = (pace subtotal × 33 + other subtotal × 28) ÷ 30")}</p>}
     {id==="examples"&&<div id="calculation" className="mt-4 rounded-xl bg-slate-50 p-4">
       <p>{t("0–120 分对应 1–122 岁。两个节点之间按比例换算，最后四舍五入到整数岁。|0–120 分對應 1–122 歲。兩個節點間按比例換算，最後四捨五入到整數歲。|Scores of 0–120 map to ages 1–122. Between two points, scale proportionally and round the final age to the nearest whole year.")}</p>
       <dl className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5">{anchors.map(([points,age])=><div className="rounded-lg bg-white p-2 text-center" key={points}><dt className="text-sm">{points}{t(" 分| 分| pts")}</dt><dd className="font-bold text-blue-800">{age}{t(" 岁| 歲| yrs")}</dd></div>)}</dl>
     </div>}
   </section>)}
   {atlas}
   <div className="flex flex-wrap items-center gap-5"><Link href={path+"/take"} className="rounded-full bg-amber-300 px-6 py-3 font-semibold">{t("免费开始 30 题测试|免費開始 30 題測驗|Start the free test")} →</Link><Link className="underline" href={path+"#cards1"}>{t("浏览全部 122 张动物卡|瀏覽全部 122 張動物圖卡|Explore all 122 cards")}</Link></div>
   <JsonLd id="mental-age-classic-faq" data={{"@context":"https://schema.org","@type":"FAQPage",mainEntity:faq.map(([,q,a])=>({"@type":"Question",name:t(q),acceptedAnswer:{"@type":"Answer",text:t(a)}}))}}/>
 </main>;
}
