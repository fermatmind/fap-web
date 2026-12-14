import { ResourceGuide } from "@/components/questionnaires/ResourceGuide";
import { traditionalSearchMetadata } from "@/lib/seo/traditionalSearchMetadata";
import { pages, type PageKind } from "@/lib/friendship/publicCopy";
import { friendshipCopy, friendshipSourceLocale, type FriendshipDisplayLocale } from "@/lib/friendship/traditional";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { QuizNextLink } from "@/components/tests/QuizNextLink";
import { PUBLIC_PATH } from "@/lib/friendship/core";
import { QuestionActivity } from "./QuestionActivity";
import { FriendshipScoreExample } from "./FriendshipScoreExample";
import { CreatorToolkit } from "./CreatorToolkit";
import "./friendship.css";
const friendshipCover = "/images/test-covers/friendship-quiz.webp";
export function resourceMetadata(locale: FriendshipDisplayLocale, kind: PageKind): Metadata {
  const suffix = kind === "home" ? "" : `/${kind}`;
  const [title, description] = pages[kind][friendshipSourceLocale(locale)];
  const path = `/${locale}${PUBLIC_PATH}${suffix}`;
  if (locale === "zh-TW") {
    const copy = friendshipCopy(locale);
    const localizedTitle = kind === "home" ? "朋友默契測驗：你有多了解我？" : copy(title);
    return traditionalSearchMetadata(path, {
      title: localizedTitle, description: copy(description), alternates: { canonical: path },
      robots: { index: false, follow: true },
      openGraph: { title: localizedTitle, description: copy(description), locale: "zh_TW", url: path, images: [friendshipCover] },
      twitter: { card: "summary_large_image", title: localizedTitle, description: copy(description), images: [friendshipCover] },
    });
  }
  return buildPageMetadata({ locale, pathname: path, title, description, imagePath: friendshipCover,
    alternatesByLocale: { en: `/en${PUBLIC_PATH}${suffix}`, zh: `/zh${PUBLIC_PATH}${suffix}`, xDefault: `/en${PUBLIC_PATH}${suffix}` } });
}
export function FriendshipNav({ locale }: { locale: FriendshipDisplayLocale }) {
  const copy = friendshipCopy(locale);
 return <nav className="fq-subnav" aria-label={locale !== "en" ? copy("朋友默契导航") : "Friendship quiz navigation"}>{Object.keys(pages).map((kind) => <Link key={kind} prefetch={false} href={`/${locale}${PUBLIC_PATH}${kind === "home" ? "" : `/${kind}`}`}>{kind === "home" ? (locale !== "en" ? copy("在线出题") : "Make a quiz") : kind === "questions" ? (locale !== "en" ? copy("问题与打印") : "Questions & printable") : kind === "scores" ? (locale !== "en" ? copy("分数解释") : "Read your score") : (locale !== "en" ? copy("玩法与管理") : "How to play")}</Link>)}<Link href={`/${locale}/tests#more-tests`}>{locale !== "en" ? copy("更多测试") : "More tests"}</Link></nav>; }
export function PublicResource({ locale, kind }: { locale: FriendshipDisplayLocale; kind: PageKind }) {
  const copy = friendshipCopy(locale);

  if (kind === "home") notFound(); const zh = locale !== "en"; const [heading, description] = pages[kind][friendshipSourceLocale(locale)].map(copy);
  const entry = `/${locale}${PUBLIC_PATH}`;
  const sections: [string, string][] = kind === "questions" ? [
      ["printable-heading", locale === "zh-TW" ? "列印活動包" : zh ? "打印活动包" : "Printable quiz pack"],
      ["host-round", locale === "zh-TW" ? "主持步驟" : zh ? "主持步骤" : "Host a round"],
      ["worked-example", locale === "zh-TW" ? "計分示例" : zh ? "计分示例" : "Scoring example"],
      ["question-list-heading", locale === "zh-TW" ? "24道朋友二選一" : zh ? "24道朋友二选一" : "24 this-or-that questions"],
      ["quick-round", zh ? copy("六题线下短局") : "Six-question offline round"],
      ["conversation", locale === "zh-TW" ? "繼續聊" : zh ? "继续聊" : "Conversation starters"],
    ] : kind === "how-to-play" ? [
      ["received-invite", zh ? copy("收到邀请后怎么答题") : "How to join a friend’s quiz"],
      ["choices", zh ? copy("从你的选择开始") : "Start with your own choices"],
      ["manage", zh ? copy("邀请入口与管理入口分开") : "Your invite and management access are different"],
      ["resume", zh ? copy("刷新、换设备或找不到进度") : "Refreshes, new devices and missing progress"],
      ["expiry", zh ? copy("记录、退出与到期") : "Entries, closure and expiry"],
      ["privacy", zh ? copy("尊重朋友的边界") : "Keep it comfortable for everyone"],
      ["creators", locale === "zh-TW" ? "創作者資料" : zh ? "创作者资料" : "Creator kit"],
    ] : [
      ["sample-score", locale === "zh-TW" ? "分數示例" : zh ? "分数示例" : "Sample score"],
      ["matches", zh ? copy("分数算的是猜中，不是相似") : "Matches measure guessing, not similarity"],
      ["percentages", zh ? copy("百分比与游戏称号") : "Percentages and playful titles"],
      ["radar", zh ? copy("六维雷达、类别亮点与平均参照") : "How to read the radar and its comparison"],
      ["answers", zh ? copy("逐题反馈、连击与猜中率") : "Why guesses lock, and what the question breakdown means"],
      ["ties", zh ? copy("并列排名与再玩") : "Tied rankings and replaying"],
      ["discussion", zh ? copy("如何聊一聊没猜中的题") : "What to do with a surprising answer"],
      ["solo", zh ? copy("“大家怎么选”和单人模式的边界") : "Everyone's choices and solo play"],
    ];
  const siblings = (["questions", "how-to-play", "scores"] as const).filter(other => other !== kind);
  return <ResourceGuide locale={locale} title={heading} summary={description} entry={entry}
    name={locale === "zh-TW" ? "朋友默契" : zh ? "朋友默契" : "Friendship Quiz"} category={zh ? copy("费马测试 · 朋友默契") : "FERMATMIND · FRIENDSHIP QUIZ"}
    navigation={<FriendshipNav locale={locale} />} sections={sections}
    related={siblings.map(other => ({ href: entry + "/" + other, title: copy(pages[other][friendshipSourceLocale(locale)][0]) }))}>
    <div className="fq-page fq-copy fq-resource">
    {kind === "questions" ? <QuestionActivity locale={locale} />
    : kind === "how-to-play" ? <>
      <section id="received-invite" className="scroll-mt-24">
        <h2>{zh ? copy("收到邀请后怎么答题") : "How to join a friend’s quiz"}</h2>
        <ol>
          <li>{zh ? copy("打开朋友发来的挑战链接，输入昵称。") : "Open the challenge link your friend sent you and enter a nickname."}</li>
          <li>{zh ? copy("每题猜朋友当时的选择。确认后会揭晓答案，这题就不能再改。") : "Guess what your friend chose. Confirm each guess to reveal their answer and lock in yours."}</li>
          <li>{zh ? copy("答完查看分数和并列榜单。如果浏览器已保存进度，可以用它打开原链接继续。") : "Finish to see your score and the leaderboard. If your browser saved your progress, reopen the original link there to continue."}</li>
        </ol>
        <p><Link href={`/${locale}${PUBLIC_PATH}/scores#sample-score`}>{zh ? copy("看看分数和榜单示例") : "See an example score and leaderboard"}</Link></p>
      </section>
      <p><a href="#creators">{zh ? copy("创作者资料、演示视频与直播操作卡 ↓") : "Creator kit, demo videos & live cue card ↓"}</a></p><h2 id="choices">{zh ? copy("从你的选择开始") : "Start with your own choices"}</h2><ol><li>{zh ? copy("用化名创建，选择30、60、90、120或150题。六类题目各占六分之一；你不必符合每道题，生成前可以同类换题。") : "Enter a nickname and choose 30, 60, 90, 120 or 150 questions. Each of six categories gets an equal share. Swap a question for another from the same category before making the invite."}</li><li>{zh ? copy("按你自己会选的答案作答。可返回修改，最后检查后生成邀请。生成后题目、顺序及答案冻结，不能偷偷改分。") : "Answer as yourself. Go back to edit, review everything, then make the invite. Questions, order and the answer key freeze at that point."}</li><li>{zh ? copy("复制邀请链接或调用系统分享，由你确认发送。分享图带有这份邀请的二维码。Stories导出会下载竖图并尝试同时复制邀请链接：上传图片后添加“链接”贴纸并粘贴；复制失败时可使用页面显示的邀请链接。下载或打开分享面板不代表消息已发送。") : "Copy the invite or open your device's share sheet. You decide whether to send it. Cancelling doesn't send anything. Share images include a QR for this invitation. Stories export starts the image download and tries to copy the invite link in the same click: upload the picture, add a Link sticker and paste. If copying fails, use the visible invitation field. A download or opened share sheet does not confirm that a message was sent."}</li><li>{zh ? copy("朋友打开链接，用化名猜你的选择。每次选择立即由服务端确认并揭晓，猜中可累计连击；揭晓后不能改答。完整提交后查看分数与逐题对照，网络重试不会新增榜单记录。") : "A friend opens your link and enters a nickname. Each choice reveals your answer straight away; consecutive matches build a streak. A revealed guess stays locked, even after refreshing. The final screen brings together the score, category radar and friendboard. A retry returns the same result rather than adding another entry."}</li></ol><h2 id="manage">{zh ? copy("邀请入口与管理入口分开") : "Your invite and management access are different"}</h2><p>{zh ? copy("邀请持有者能参与并看到可见榜单，不能管理。创建后下载私人管理文件，其中链接带管理密钥；持有密钥的人可以看答案、隐藏与恢复记录、关闭或删除挑战。不要把管理文件发给好友。") : "Invite holders can play and see the visible friendboard, but can't manage it. Download your private management file after creating. Its link carries a management key: anyone holding that key can view your answer key, hide or restore entries, close or delete the quiz. Never send that file to friends."}</p><h2 id="resume">{zh ? copy("刷新、换设备或找不到进度") : "Refreshes, new devices and missing progress"}</h2><p>{zh ? copy("允许存储时，未完成进度保存在当前浏览器。主入口最多列出本机最近20个挑战，其他挑战请用管理文件访问；好友再次打开同一邀请可恢复自己的进度或结果。无痕窗口、存储被拒绝或清理浏览器会失去本机副本；网页会明确提示。跨设备管理需使用保存的私人管理文件，好友进度与结果不会跨设备同步。没有账号，不支持用昵称找回遗失密钥。") : "When storage is allowed, unfinished progress stays in the current browser. The tool lists up to 20 recent locally saved quizzes; use the private file for older ones. Friends can reopen the same invite to restore progress or their result. Private browsing, denied storage or clearing browser data can remove that copy; the interface warns you when saving fails. Use the private management file on another device. Friends' progress and results don't sync across devices. There is no account or nickname-based way to recover a lost key."}</p><h2 id="expiry">{zh ? copy("记录、退出与到期") : "Entries, closure and expiry"}</h2><p>{zh ? copy("挑战保留90天，到期停止访问，每小时清理任务按批次删除到期数据。最多1000条记录。关闭邀请会阻止游玩与结果读取，创建者仍能管理并重新开放。隐藏记录后，该记录退出公开榜单及平均参照；可恢复。删除挑战会永久移除题组及全部记录。创建者预演不计入榜单或汇总。") : "A quiz lasts 90 days. Access stops at expiry, and hourly cleanup deletes expired data in batches. Each quiz holds up to 1,000 entries. Closing blocks play and result access, while the creator can still manage and reopen it. Hidden entries disappear from the public ranking and comparisons and can be restored. Deleting removes the quiz and all entries permanently. Creator previews never enter rankings or aggregate counts."}</p><h2 id="privacy">{zh ? copy("尊重朋友的边界") : "Keep it comfortable for everyone"}</h2><p>{zh ? copy("只用化名，不写联系方式或私人信息。公开发布邀请时，陌生人也能玩。不要用小游戏逼问私人经历、要求证明忠诚，或拿低分惩罚朋友。发现不当昵称可隐藏记录，也可关闭挑战。") : "Use made-up names and leave out contact details or private information. A publicly posted invite can be played by strangers. Don't use the game to pressure someone into revealing private experiences, proving loyalty or defending a low score. Hide inappropriate entries or close the quiz when needed."}</p><CreatorToolkit locale={locale} /></>
    : <><p><Link href={`/${locale}${PUBLIC_PATH}/how-to-play#received-invite`}>{zh ? copy("还没答题？查看受邀玩法") : "Taking a friend’s quiz? See how to join"}</Link></p><FriendshipScoreExample locale={locale} /><h2 id="matches">{zh ? copy("分数算的是猜中，不是相似") : "Matches measure guessing, not similarity"}</h2><p>{zh ? copy("出题者先选择自己的偏好，构成冻结答案。好友猜中了几题，就记几分。若朋友自己爱喝热饮，却正确猜到你偏爱冷饮，这题照样得分；双方自己的偏好是否一样不参与计分。") : "The creator's own choices form the frozen answer key. A friend scores one point for each matching guess. If a friend prefers hot drinks but correctly guesses that you prefer cold drinks, that is still a match. Whether your own preferences are similar doesn't enter the score."}</p>
      <p>{locale === "en" ? "Interested in how you and a friend handle everyday situations?" : locale === "zh-TW" ? "想回顧最近四週的相處情形嗎？" : "想回顾最近四周的相处情况吗？"}{" "}
        <QuizNextLink target="friendship-compatibility" locale={locale}>
          {locale === "en" ? "Reflect on how your friendship works" : locale === "zh-TW" ? "自己做一份友誼相處測驗" : "自己做一份友谊相处测试"}
        </QuizNextLink>
      </p><h2 id="percentages">{zh ? copy("百分比与游戏称号") : "Percentages and playful titles"}</h2><p>{zh ? copy("百分比 = 猜中数 ÷ 总题数 × 100，显示四舍五入整数。例如22/30显示73%，不是人口第73百分位。0/30就是0%，30/30就是100%。称号按显示百分比分段：90%以上“细节侦探”，73%以上“默契同频”，50%以上“渐入佳境”，27%以上“反转探索家”，其余“新发现满满”。") : "Percentage = matches ÷ questions × 100, rounded to a whole number. For example, 22/30 displays 73%, not the 73rd population percentile. 0/30 is 0%; 30/30 is 100%. Titles use that displayed percentage: 90%+ Detail detective, 73%+ On the same wavelength, 50%+ Getting the picture, 27%+ Plot twist explorer, and Fresh discoveries below that."}</p><p>{zh ? copy("这些是原创游戏标签，没有心理测量验证。即便长期好友也会猜错：偏好会变，题目可能不贴切，你对自己的描述也可能与朋友看到的不同。") : "These are original game labels, with no psychometric validation. Long-time friends can miss answers: preferences change, a question may not fit, and someone's self-description can differ from what a friend sees."}</p><h2 id="radar">{zh ? copy("六维雷达、类别亮点与平均参照") : "How to read the radar and its comparison"}</h2><p>{zh ? copy("雷达图六个方向分别显示该类猜中率，紫色是你，灰色虚线是其他可见记录的平均。六类分别计算猜中数/该类题数。最高的类别都会列为本次亮点，有并列就全部显示。对照平均只使用同一冻结挑战里其他可见完成记录，排除自己、隐藏记录及创建者预演；没有其他记录就明确显示“暂无平均参照”。它不是全站平均，更不是人群常模；重复设备可能产生多条记录。") : "The purple radar shape shows your match rate in each of six categories. A grey dashed shape appears only when other visible entries provide a comparison. Read each direction separately: a larger shape is not a relationship diagnosis. Each category uses its own matches divided by its question count. All categories tied for your highest rate appear as highlights. The comparison averages other visible completed entries on this exact frozen quiz, excluding you, hidden entries and creator previews. With no other entries, it says there is no average. This isn't a site-wide or population norm, and another device may create another entry."}</p><h2 id="answers">{zh ? copy("逐题反馈、连击与猜中率") : "Why guesses lock, and what the question breakdown means"}</h2><p>{zh ? copy("好友选好后立即揭晓；已揭晓的选择会锁定，返回只能查看。答对连续累计连击，答错归零，结果页保留本轮最佳连击。刷新仍会恢复这个浏览器凭证下服务端已确认的作答。逐题猜中率按本题组可见完成记录计算，包含自己，排除隐藏记录和预演；按猜中率从低到高排列，无记录时不显示虚构百分比。") : "Choosing an option commits that guess before the answer is revealed. Back lets you review, not rewrite it; a network retry cannot turn a miss into a match. Correct guesses build a streak and a miss resets it, while the result keeps your longest run. A refresh restores committed guesses for this browser key. The question breakdown uses all visible completed entries on this quiz, including yours, and lists the hardest questions first. Hidden entries and previews do not count; an empty sample gets no invented percentage."}</p><h2 id="ties">{zh ? copy("并列排名与再玩") : "Tied rankings and replaying"}</h2><p>{zh ? copy("榜单按猜中数排列，同分共享名次。并列记录按提交时间先后显示；若时间也相同，系统用记录编号保持顺序。显示在前不会获得更高名次。相同浏览器只能留下首个完成记录，重复提交原答案会返回同一结果。换设备或清空存储无法可靠识别为同一人，因此不把排名当竞赛认证。") : "The friendboard sorts by matches and gives equal scores the same rank. Tied entries appear in submission order, with a record ID used when timestamps match. Appearing first in a tie does not earn a higher rank. This browser retains its first completed entry; resubmitting the same choices returns that result. Another device or cleared storage can't reliably be recognized, so treat the ranking as a game, not a verified competition."}</p><h2 id="discussion">{zh ? copy("如何聊一聊没猜中的题") : "What to do with a surprising answer"}</h2><p>{zh ? copy("挑一道双方都愿意谈的题，说“我以为你会选A，因为上次……你这次为什么选B？”先听对方解释，不把猜错理解成不关心。想再来一轮，可由创建者生成同长度新题，优先选未用题；长题组可能复用部分题。也可以换你出题，让对方猜。") : "Pick one question you both want to discuss: 'I guessed A because last time… What made you pick B?' Listen before reading a miss as a lack of care. The creator can make another round of the same length, prioritizing unused questions; longer rounds may reuse some. Or swap roles and let your friend guess you."}</p><h2 id="solo">{zh ? copy("“大家怎么选”和单人模式的边界") : "Everyone's choices and solo play"}</h2><p>{zh ? copy("这是另一种任务：看创建者为自己选了哪一边，而非好友猜中几题。只统计主动同意汇总、未关闭且未到期的最新200份创建记录，每题至少20份答案才显示。它计答案，不等于独立人数；样本小且非随机，不推断任何国家、人群或性格分布。样本不足时保留空状态，单人答案不上传。") : "This answers a different question: which side creators chose for themselves, rather than how accurately friends guessed. It uses up to 200 recent active quizzes whose creators opted in, and shows a question only with at least 20 eligible answers. Counts are answers, not unique people. This small, self-selected sample doesn't represent a country, population or personality distribution. Insufficient samples stay empty; solo answers aren't uploaded."}</p></>}
    <p className="fq-hide-print"><Link className="fq-primary" href={`/${locale}${PUBLIC_PATH}#create`}>{zh ? copy("创建我的朋友默契挑战") : "Make my friendship quiz"} →</Link></p><p className="fq-muted">{zh ? copy("费马测试编辑部 · 原创游戏与说明 · 版本 friendship-v1") : "FermatMind Editorial · Original game and guide · friendship-v1"}</p></div><JsonLd id={`friendship-${kind}-${locale}`} data={{ "@context": "https://schema.org", "@type": "WebPage", name: heading, description, url: `https://fermatmind.com/${locale}${PUBLIC_PATH}/${kind}`, inLanguage: locale === "zh-TW" ? locale : zh ? "zh-CN" : "en", publisher: { "@type": "Organization", name: zh ? copy("费马测试") : "FermatMind" } }} /></ResourceGuide>;
}
