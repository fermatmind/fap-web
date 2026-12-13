import {
  ids,
  localeIndex,
  names,
  type DereLocale,
  type dereProfile,
} from "@/lib/questionnaires/dereProfiles";

const lines = [
  [
    [
      "Look who finally got us tickets!",
      "Seriously, I’m glad it’s you I’m going with.",
      "A joke can hide the thank-you. Follow it with one plain sentence.",
    ],
    [
      "谁这么厉害，居然抢到票了！",
      "说真的，能和你一起去我特别开心。",
      "打趣可能盖过谢意。玩笑后面补一句真心话。",
    ],
    [
      "誰這麼厲害，居然搶到票了！",
      "說真的，能跟你一起去我超開心。",
      "玩笑可能蓋過謝意。鬧完記得補一句真心話。",
    ],
  ],
  [
    [
      "I’ve got the route. Meet at six?",
      "I remembered you like the aisle. I booked it.",
      "A plan can sound like a chore. Say why you picked that seat.",
    ],
    [
      "路线我查好了，六点见？",
      "记得你喜欢过道，帮你订好了。",
      "安排得太简短，听着像交代任务。说说你为什么选这个座位。",
    ],
    [
      "路線查好了，六點見？",
      "記得你喜歡靠走道，幫你訂好了。",
      "只講安排可能像在交代事情。不妨說說你為什麼挑這個位子。",
    ],
  ],
  [
    [
      "Count me in. I’ll message later.",
      "I’ve been hoping we’d get to go together.",
      "A pause leaves room for guessing. A quick yes can buy time for a longer note.",
    ],
    [
      "算我一个，晚点找你。",
      "我盼着和你一起去好久了。",
      "停顿容易让人拿不准。先给个肯定回复，再慢慢写。",
    ],
    [
      "算我一個，晚點傳訊息給你。",
      "我一直很期待跟你一起去。",
      "停頓容易讓人猜不透。先說好，再慢慢寫下想說的話。",
    ],
  ],
  [
    [
      "Yes! I’ve been counting down the days!",
      "I’m so happy you thought of me. Want to pick a song?",
      "Enthusiasm can sound like a deadline. Leave space for a later reply.",
    ],
    [
      "好耶！我都开始倒数了！",
      "你能想到我，我好开心。要不要一起选首歌？",
      "热情有时像催促。告诉朋友晚点回复也可以。",
    ],
    [
      "太好了！我都開始倒數了！",
      "你想到我，我好開心。要不要一起挑首歌？",
      "太熱情有時像在催人。讓朋友知道晚點回也沒關係。",
    ],
  ],
];

export function DereScene({
  profile,
  locale,
}: {
  profile: ReturnType<typeof dereProfile>;
  locale: DereLocale;
}) {
  const index = localeIndex(locale);
  const t = (...values: string[]) => values[index];
  return (
    <section className="grid gap-3 rounded-2xl bg-slate-50 p-4 text-slate-900">
      <h3 className="text-lg font-bold">
        {t(
          "Which reply sounds like you?",
          "哪句回复更像你？",
          "哪一句比較像你？",
        )}
      </h3>
      <p>
        {t(
          "A friend found tickets to your favorite show. Try these lines out loud, then write your own.",
          "朋友抢到了你最想看的演出的票。试着念念下面的例句，再换成你的说法。",
          "朋友搶到你最想看的演出門票。試著念念這些例句，再換成你的說法。",
        )}
      </p>
      {profile.cast.map((i) => {
        const [group, direct, note] = lines[i][index];
        return (
          <div key={ids[i]} className="rounded-xl bg-white p-3">
            <p className="font-bold">{names[locale][i]}</p>
            <p className="mt-2">
              <strong>{t("Group chat · ", "群聊 · ", "群組 · ")}</strong>
              {group}
            </p>
            <p className="mt-2">
              <strong>{t("One to one · ", "私聊 · ", "私訊 · ")}</strong>
              {direct}
            </p>
            <p className="mt-2 text-sm text-slate-600">{note}</p>
          </div>
        );
      })}
      <details>
        <summary className="cursor-pointer py-2 font-semibold">
          {t(
            "How did I get this card?",
            "这张卡怎么选出来的？",
            "這張卡怎麼選出來的？",
          )}
        </summary>
        <p>
          {t(
            "The 27 story titles describe combinations of four counts. All top ties stay equal. A single leader can have a close second only if that style alone is next, with at least four picks and a gap of one or two. The lines are examples, not your recorded answers.",
            "27 个称号来自四项次数的组合。最高同分全部并列。只有一项最高时，若第二名单独一项、至少选了4次且只差1或2次，卡面也会写上它。台词为情境示例。",
            "27 個稱號來自四項次數的組合。最高同分一律並列。只有一項最高時，若第二名只有一項、至少選了4次且只差1或2次，卡片也會列出它。台詞是情境範例。",
          )}
        </p>
      </details>
    </section>
  );
}
