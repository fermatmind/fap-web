import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
import {Reasons} from "./Reasons";

export function HollandReasons({locale="zh"}:{locale?:"zh"|"zh-TW"|"en"}={}){
  if(locale==="en")return <Reasons points={[
    ["Which part of a science fair would you enjoy?", "Imagine showing children how a paper bridge holds weight. Would you investigate how folds affect its strength, draw a step-by-step diagram or guide visitors through the activity?", "Those choices draw on Investigative, Artistic and Social interests. Start with a task you’d gladly repeat. Use the 743 occupational interest profiles to find roles worth exploring, then check how often the task comes up.","Explore tasks by interest","#holland-careers"],
    ["Why look beyond the three letters in IAR?", "In the sample, Investigative and Artistic both score 75. I comes first in the code, but the scores are tied. Realistic comes third at 70, so building the bridge is worth a try, too.", "Social scores 57.5 and falls outside the code. If you’re curious about teaching, compare the experience of helping a visitor with building the model yourself.","See how ties affect letter order","#holland-method"],
    ["Would you rather run the experiment or teach it?", "Take two identical sheets of paper. Fold each one differently and count how many coins each bridge holds. Then talk a friend through the steps and notice where they need help.", "With ten minutes left, would you try another fold or find a clearer way to explain the tricky step? When looking at internships, ask how much time goes to experiments and how much to demonstrations.","Interpret your code using a trial task","#faq-riasec-code"]
  ]} profile={{locale:"en",title:"Six roles at the paper bridge exhibit",source:"Fictional IAR sample",instruction:"Choose an interest to try an activity. Scores come from the public sample. The exhibit is an illustration.",columns:["Interest","Task","Score"],rows:[
    ["Investigative","Test",75,"Change one variable","Keep the paper and span the same. Change the number of folds and measure how much weight the bridge holds."],
    ["Artistic","Draw",75,"Illustrate the folds","Draw three pictures showing how the paper becomes a bridge. Which picture would be hardest to do without?"],
    ["Realistic","Build",70,"Steady the bridge","Adjust the supports and add coins one at a time. Watch where the surface starts to bend."],
    ["Social","Teach",57.5,"Guide a friend","Have a friend follow your instructions. Explain a step another way if they get stuck."],
    ["Enterprising","Pitch",22.5,"Recruit a team","Pitch the paper bridge challenge to a student club and persuade members to help secure a booth."],
    ["Conventional","Log",0,"Check the records","Number each bridge and check its folds, span and coin count. Zero indicates low interest in these activities on this attempt."]
  ]}} footer={["Want to see the full IAR report?","Follow the same six scores through a comparison of industrial design and graphic design.",<Link key="sample" prefetch={false} href="/en/reports/samples/holland">View the 60-question sample report<ArrowUpRight size={17} aria-hidden/></Link>]}/>;
  if(locale==="zh-TW")return <Reasons points={[
    ["辦一場科學展，你想負責哪個部分？","同樣要讓孩子看懂紙橋為什麼能承重，有人想弄清楚摺痕對橋面的影響，有人想畫步驟圖，也有人想在攤位上帶孩子動手做。","這三件事分別對應研究型、藝術型和社會型興趣。費馬提供 743 組職業興趣資料供比對。先挑出你願意多做幾次的事，再找經常有這類任務的職缺。","從六型興趣查找工作任務","#holland-careers"],
    ["有了三字何倫碼 IAR，為什麼還要看六型分數？","公開範例裡，研究型 I 和藝術型 A 都是 75 分。雖然 I 排在 A 前面，兩項其實並列。第三名現實型 R 有 70 分，親手搭橋也值得一試。","社會型 S 得了 57.5 分，沒出現在代碼裡。如果你對現場解說有興趣，還是可以試試看，再跟做模型的經驗比較。","同分時，字母怎麼排序？","#holland-method"],
    ["研究紙橋和教人搭橋，你更想再做哪一件？","拿兩張一樣的紙，試兩種摺法，記下每座橋能放幾枚硬幣。再請朋友照你的說明摺一次，看看他在哪一步需要幫忙。","如果還有十分鐘，你想換一種摺法再測一次，還是換個說法教會朋友？找實習時，可以問清楚實驗和解說各占多少時間。","用試做紀錄解讀興趣組合","#faq-riasec-code"]
  ]} profile={{title:"紙橋展的六種分工",source:"IAR 虛構範例",instruction:"點選一種興趣，看看可以怎麼試做。分數取自公開報告，紙橋活動是示範。",columns:["興趣","分工","興趣分"],rows:[
    ["研究型","找原因",75,"只改一個條件","用相同的紙，固定橋墩間的距離，只改變摺痕數量，再測一次承重。"],
    ["藝術型","畫圖",75,"畫出摺紙步驟","用三張圖說明一張紙怎麼變成橋面。試著抽掉一張，看看哪一步最容易讓人看不懂。"],
    ["現實型","搭橋",70,"讓橋面更穩","調整支撐點，把硬幣一枚一枚放上去，觀察橋面從哪裡開始變形。"],
    ["社會型","解說",57.5,"帶朋友做一次","請朋友跟著摺。碰到他不懂的步驟，換個方式說明。"],
    ["企業型","招募",22.5,"爭取支持","向社團介紹紙橋挑戰，說服夥伴一起爭取攤位。"],
    ["常規型","紀錄",0,"核對實驗紀錄","為每座橋編號，核對摺法、跨度和硬幣數量。0 分只表示這次對這類活動興趣低。"]
  ]}} footer={["想看完整的 IAR 報告嗎？","從六型興趣分布出發，看看如何用同一份結果比較工業設計師和平面設計師的工作。",<Link key="sample" prefetch={false} href="/zh-TW/reports/samples/holland">查看 60 題報告範例<ArrowUpRight size={17} aria-hidden/></Link>]}/>;

  return <Reasons points={[
    ["办一场科普展，你想负责哪一步？","同样是给孩子讲纸桥为什么能承重，有人想查清折痕怎样影响桥面，有人想画一张拆解图，也有人想站在展台前带孩子试。","这三件事分别用到了研究型、艺术型和社会型兴趣。先把你愿意多做几次的活动挑出来，再找经常安排这些任务的岗位。","按六类兴趣查找工作任务","#holland-careers"],
    ["代码写成 IAR，为什么还要看六项分数？","公开样张里，研究型 I 和艺术型 A 都是 75 分。代码把 I 写在 A 前面，两项实际并列。排在第三的现实型 R 得了 70 分，动手做桥也值得一试。","社会型 S 得了 57.5 分，没有写进代码。如果你想试试现场讲解，仍然可以把这项活动和做模型放在一起比较。","看看同分时字母怎样排序","#holland-method"],
    ["怎样知道自己更喜欢研究还是讲解？","拿两张一样的纸，试两种折法，记录每座桥能放几枚硬币。再请朋友按你的讲解折一遍，看看他在哪一步需要帮助。","结束后，如果还能多花十分钟，你更想换一种折法重测，还是换个说法教会朋友？看实习介绍时，问清这两项各占多少时间。","用试做记录解读兴趣组合","#faq-riasec-code"]
  ]} profile={{title:"纸桥展的六种分工",source:"IAR 虚构样张",instruction:"选择一行，看看这项兴趣可以怎样试。分数沿用公开样张，活动是试做示例。",columns:["兴趣","分工","兴趣分"],rows:[
    ["研究型","查原因",75,"只改一个条件","保持用纸和桥的跨度相同，改变折痕数量，再测一次承重。"],
    ["艺术型","画图",75,"画出折叠过程","用三幅图说明平纸怎样变成桥面，试试省去哪一幅会让人看不懂。"],
    ["现实型","搭桥",70,"调稳桥面","亲手调整支点，把硬币逐枚放上去，看看桥面会从哪里开始变形。"],
    ["社会型","讲解",57.5,"陪一个人学会","请朋友跟着做。遇到他不理解的一步，换一种说法再讲。"],
    ["企业型","动员",22.5,"争取支持","向社团介绍纸桥挑战，说服伙伴一起争取一个展位。"],
    ["常规型","记录",0,"核对实验表","为每座桥编号，核对折法、跨度和硬币数量。低分只表示这次兴趣较低。"]
  ]}} footer={["想看完整的 IAR 报告？","从六维兴趣地图出发，看看同一份结果怎样用来比较两个设计岗位。",<Link key="sample" prefetch={false} href="/zh/reports/samples/holland">查看 60 题报告样张<ArrowUpRight size={17} aria-hidden/></Link>]}/>;
}
