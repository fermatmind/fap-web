import { discHistory, historyLink } from "./history";
import type { DiscFlagshipContent } from "../schema";

export const discTw: DiscFlagshipContent = {
  locale: "zh-TW",
  brand: "DISC 行為風格",
  title: "免費 DISC 行為風格測驗（60 題）｜看懂四項分數與溝通方式",
  description: "回想近三個月的工作、課業或分組經驗，約 5–8 分鐘完成 60 題。免註冊，免費查看 DISC 四項分數與相近風格的基本解讀，可另購單次進階報告。",
  hero: {
    breadcrumb: {
      home: {
        href: "/zh-TW",
        label: "費馬測試"
      },
      tests: {
        href: "/zh-TW/tests",
        label: "所有測驗"
      },
      label: "頁面導覽"
    },
    eyebrow: null,
    title: "免費 DISC 測驗",
    titleSuffix: { prefix: "", text: "從四維分數看懂" },
    subtitle: "你的行為風格",
    subtitlePlacement: "inside",
    intro: "團隊遲遲做不了決定，你會先提方案、聽意見、協調分工，還是確認風險？回想近三個月的合作經驗，答完 60 題，免費查看 D、I、S、C 四項分數與基本解讀。需要更詳細的建議時，可單次選購深度報告。",
    secondaryCta: {
      href: "/zh-TW/reports/samples/disc?version=2",
      label: "看完整報告範例"
    },
    trustBadges: [
      "基本結果免費",
      "約 5–8 分鐘",
      "免註冊"
    ]
  },
  start: "免費開始 60 題測驗",
  toc: "本頁目錄",
  sections: "章",
  swipe: "左右滑動查看完整表格",
  preview: {
    title: "報告預覽 · 模擬作答",
    tabs: [
      "單項突出",
      "兩項接近",
      "四項接近"
    ]
  },
  chapters: [
    {
      id: "questionnaire-results",
      variant: "resultShowcase",
      "label": "為什麼要做 DISC 測驗？",
      "title": "DISC 測驗能告訴你什麼？",
      "lead": "DISC 測驗幫你了解，和別人共事時，你更常推動決策、帶動討論、支持夥伴，還是核對細節。完成 60 題後，可免費查看四項分數與基本解讀。",
      "blocks": [
        {
          "type": "profilePreview",
          "title": "行為風格剖面",
          "context": "同樣是開會時第一個發言，有人先說「今天就決定」，有人先問「還有誰有不同想法？」報告能幫你分辨這兩種習慣，也能看出它們何時一起出現。",
          "checklist": [
            {
              "label": "你如何推動決策",
              "text": "遇到分歧，你會先提出可行方案，還是先聽聽其他人的意見？範例中 D 和 I 都較高，提案和邀請回應可以接連發生。"
            },
            {
              "label": "你如何支援團隊",
              "text": "同事說這週做不完時，你會先協調人力，還是先確認哪些工作必須交付？S 和 C 分別記錄這兩種做法的頻率。"
            },
            {
              "label": "讀懂分數的差距",
              "text": "四項各按 0–100 分計算。範例中 D 比 I 高 5 分，兩項一起解讀。S 為 46.7 分，無法據此判斷一個人是否可靠。"
            },
            {
              "label": "把結果帶進下一次討論",
              "text": "如果你常常先提方案，下次可以問「哪些資訊會讓我們改變決定？」再看看討論是否帶來實際調整。"
            }
          ],
          "caption": "這份範例中，推動決策與帶動討論最常出現。兩項只差 5 分，因此報告將 D 和 I 放在一起解讀。"
        }
      ]
    },
    {
      id: "questionnaire-purpose",
      variant: "structure",
      "label": "DISC 的起源與測量方式",
      "title": "什麼是 DISC 行為風格測驗？",
      "lead": "DISC 行為風格測驗是一份自評問卷，幫你了解人際互動中的行為習慣。回想近三個月與人合作的經驗，依照自己採取各種做法的頻率作答。D、I、S、C 分別代表推進處理、表達帶動、穩定支援和規範核對。四個向度分開計分，你可能在好幾項都得高分。",
      "blocks": [
        {
          "type": "timeline",
          "counts": [
            15,
            15,
            15,
            15
          ],
          "question": "從四種行為到一份問卷，DISC 經歷了什麼？",
          "context": [
            "1928 年，心理學家威廉・馬斯頓在《常人的情緒》中探討人如何回應周遭環境。他提出四種反應方式，當時並未編製測驗。今天常見的 DISC 問卷是後來才出現的。",
            "20 世紀中期，華特・克拉克請受測者挑出符合自己的形容詞，再用馬斯頓的觀點解釋結果。後來的報告開始比較兩人的行為風格，也透過領導和衝突情境，幫助讀者理解自己的反應。下圖整理其中一系列產品的發展。 "
          ],
          "nodes": discHistory([
            "提出四種反應方式",
            "用形容詞描述自己",
            "修訂問卷題目",
            "比較兩人的行為風格",
            "分析領導行為",
            "探討如何處理衝突"
          ]),
          "scrollHint": "左右滑動，查看全部 6 個節點 →",
          "caption": "從行為理論到商業測驗，1928–2017 年。點選節點可查閱來源。費馬 60 題版獨立計分。",
          "reading": {
            "historyLink": historyLink("查閱 DiSC 發展史（PDF）↗"),
            "interpretation": {
              "title": "同樣是 D 得 83.3 分，為什麼一份寫 D，另一份寫 D / I？",
              "text": "兩個人都常在討論卡住時提出下一步。一人說「先試一週」，另一人說完又問「有誰看到我漏掉的風險？」兩人推動決定的頻率可以一樣，邀請別人參與的頻率卻可能不同。把 I 放回同一條刻度，就看得出差別。"
            },
            "comparison": {
              "labels": [
                "樣本一 · 單項突出",
                "樣本二 · 兩項接近"
              ],
              "example": "D 83.3　I 63.3",
              "point": {
                "label": "I 與 D",
                "value": 83.3
              },
              "peer": 78.3,
              "peerJoiner": " 和 ",
              "unit": "得分",
              "caption": "兩份模擬答卷的 S 都是 46.7，C 都是 60.0。圖中只改變 I 的分數。0–100 表示自評行為頻率，無法據此推算群體排名。"
            },
            "takeaway": {
              "title": "分數低，就代表做不好嗎？",
              "text": "有人在會議上很少主動發言，卻會在會後逐一確認分工。想了解他有沒有交代清楚，還得看夥伴是否知道接下來要做什麼。自評頻率無法取代能力評估，也不適合用於招募篩選或臨床診斷。"
            },
            "glossary": {
              "label": "看同一件事的四種回應 →",
              "href": "#disc-directions"
            }
          },
          "measures": {
            "title": "單獨解讀 D",
            "text": "兩項相差 20 分。這份答卷中，提出行動方案比帶動討論更常見。"
          },
          "limits": {
            "title": "一起解讀 D 和 I",
            "text": "兩項只差 5 分，落在 6.25 分的解讀範圍內。主動提議和邀請回應都值得留意。"
          },
          "design": {
            "title": "DISC 測驗一定要做 60 題嗎？",
            "text": "不同版本的題數和答法各有不同。費馬版採五點頻率量尺，從「幾乎從不」到「幾乎總是」。每個面向各有 15 題，涵蓋啟動任務、表達意見、持續合作、因應變化與交付前確認，每種情境各 3 題。"
          },
          "scoring": {
            "label": "看一題怎麼計分 →",
            "href": "#questionnaire-method"
          }
        }
      ]
    },
    {
      id: "disc-directions",
      variant: "dimensionSpectrum",
      "label": "分數愈高愈好嗎？",
      "title": "DISC 四個向度的分數代表什麼？",
      "lead": "D、I、S、C 各有一條 0–100 分的刻度。分數越高，表示你在最近三個月越常採用這類做法。四項可以同時很高，也可以同時很低。高低沒有優劣之分。假設週五就要開放活動報名，負責報到的志工突然請假。你會先做什麼？",
      "blocks": [
        {
          "type": "discDimensions",
          "items": [
            {
              "axis": "D",
              "name": "推進處理",
              "question": "報名時間要改嗎？",
              "text": "D 較高時，你可能先決定週五照常開放，今天找好代班人選。D 較低時，你可能先聽完各組的安排，再決定是否改期。",
              "prompt": "如果沒人拍板，你通常會等多久才提出決定？",
              "href": "/zh-TW/tests/explore/disc/results/single-d"
            },
            {
              "axis": "I",
              "name": "表達帶動",
              "question": "怎樣讓大家說出替代方案？",
              "text": "I 較高時，你可能先在群組裡提出一個想法，邀請大家補充。I 較低時，你可能先聽幾個人的意見，想清楚後再單獨回覆。",
              "prompt": "當群組裡沒人回應，你會怎樣接下一句？",
              "href": "/zh-TW/tests/explore/disc/results/single-i"
            },
            {
              "axis": "S",
              "name": "穩定支援",
              "question": "誰能接下空出來的班？",
              "text": "S 較高時，你可能先問搭檔哪段時間方便，再陪他走一遍流程。S 較低時，你可能直接重排班次，讓各自接手的人自行安排。",
              "prompt": "換班以後，你還會在什麼時候聯絡代班的人？",
              "href": "/zh-TW/tests/explore/disc/results/single-s"
            },
            {
              "axis": "C",
              "name": "規範核對",
              "question": "新名單可以發了嗎？",
              "text": "C 較高時，你可能把排班表和報名頁逐項比對。C 較低時，你可能先發出已確認的部分，等名單齊了再集中核對。",
              "prompt": "如果只能再查一項，你會查哪一項？",
              "href": "/zh-TW/tests/explore/disc/results/single-c"
            }
          ],
          "examples": [
            {
              "question": "為什麼提了方案，還要追問一句？",
              "text": "這位答題者既常提出下一步，也常邀請別人回應。例如先說「週五照常開放」，再問「哪個時段還缺人？」",
              "prompt": "上一次你提出建議後，誰的回應改變了安排？"
            },
            {
              "question": "為什麼換了人，還要一起演練？",
              "text": "這位答題者既常照顧夥伴的節奏，也常核實細節。和代班的夥伴一起模擬報到，既能幫他熟悉操作，也能發現名單漏項。",
              "prompt": "上次交接時，你確認了哪些資訊，又留了多少時間給對方？"
            }
          ],
          "summary": "5 種情境，20 組行為對照",
          "hint": "從啟動任務到交付覆核，看看同一向度在不同場合怎樣表現。",
          "description": "每組列出同一向度得分較高和較低時可能出現的做法。報告只列四個向度的分數，五種情境不另外計分。",
          "legacy": "四個向度標題連結到舊版 24 題指南。閱讀 60 題版報告時，請按四項獨立分數和分差解讀。",
          "contexts": [
            {
              "title": "啟動任務",
              "pairs": [
                [
                  "先提議今天就試一個方案。",
                  "等大家商量好再開始。"
                ],
                [
                  "主動招呼新成員聊聊想法。",
                  "先看完資料再參與討論。"
                ],
                [
                  "先問搭檔習慣怎樣配合。",
                  "先各自開工，有需要再協調。"
                ],
                [
                  "對照原始要求列出交付清單。",
                  "憑上次經驗先做一版。"
                ]
              ]
            },
            {
              "title": "表達意見",
              "pairs": [
                [
                  "意見相左時直接說出自己的選擇。",
                  "先讓各方把理由講完。"
                ],
                [
                  "舉個親身經歷，邀請大家回應。",
                  "把意見整理成文字發給負責人。"
                ],
                [
                  "對方說到一半停下時，等他繼續。",
                  "趁停頓把話題帶到下一項。"
                ],
                [
                  "發現用詞含糊時請對方舉例。",
                  "先按自己的理解往下談。"
                ]
              ]
            },
            {
              "title": "持續合作",
              "pairs": [
                [
                  "分工遲遲未定時提出具體人選。",
                  "等夥伴認領各自的任務。"
                ],
                [
                  "把夥伴做得好的地方說給大家聽。",
                  "私下向對方表示認可。"
                ],
                [
                  "約好每週固定時間追蹤。",
                  "遇到具體問題再聯絡。"
                ],
                [
                  "把每次分工的變化記下來。",
                  "沿用口頭約定繼續做。"
                ]
              ]
            },
            {
              "title": "應對變化",
              "pairs": [
                [
                  "原計畫行不通時當場選一條新路。",
                  "等備選方案更清楚再決定。"
                ],
                [
                  "召集大家一起想替代辦法。",
                  "先自己試過再分享結果。"
                ],
                [
                  "改流程時留出一段適應期。",
                  "當天就切換到新流程。"
                ],
                [
                  "聽說規則有變時查閱最新說明。",
                  "先按同事轉述的內容調整。"
                ]
              ]
            },
            {
              "title": "交付覆核",
              "pairs": [
                [
                  "收到多項回饋時先定修改順序。",
                  "等其他人排好優先順序再動手。"
                ],
                [
                  "示範修改後的效果並徵求回饋。",
                  "提交修改記錄，等對方來問。"
                ],
                [
                  "交付後約好再一起看使用情況。",
                  "交付後把後續工作交給接手人。"
                ],
                [
                  "重試上次出錯的步驟。",
                  "改完後直接交付。"
                ]
              ]
            }
          ]
        }
      ]
    },
    {
      id: "disc-framework",
      variant: "framework",
      "label": "四個分數和 15 種組合有什麼關係？",
      "title": "DISC 測驗採用什麼模型？",
      "lead": "DISC 用四個向度描述合作時的行為。費馬版分別記錄你多常推動決定、帶動討論、支持夥伴和核對細節。報告保留四項分數，再把得分接近的幾項放在一起解讀。",
      "blocks": [
        {
          "type": "funnel",
          "items": [
            {
              "title": "為什麼主動做決定的人，也會反覆核對？",
              "text": "活動臨時換場地，你當場敲定新地址，又打開地圖確認入口。第一個動作讓大家知道去哪裡，第二個動作避免有人走錯門。兩件事可以接連發生，因此問卷分開詢問推進處理（D）和規範核對（C）。"
            },
            {
              "title": "四項分數不用加起來等於 100 分",
              "text": "你常主動做決定，也習慣逐項核實，D 和 C 就可能同時得高分。假設 D 得 83.3 分、C 得 78.3 分，另外兩項較低且都與最高分相差超過 6.25 分，報告就會一起解讀 D 和 C。"
            },
            {
              "title": "60 道題目如何得出 15 種組合？",
              "text": "每個向度各有 15 題，統一計分方向後，分別換算成 0–100 分。先找最高分，再納入和它相差不超過 6.25 分的向度。四個向度中至少選出一個，依數量分成 4 種單項、6 種雙項、4 種三項和 1 種四項組合。"
            }
          ],
          "sources": [
            {
              "title": "DISC 行為架構",
              "text": "四個字母讓大家能用相同的詞彙討論行為。各版本的題目、作答方式和報告形式可能不同。其他版本的研究結果無法直接證明這份問卷的效度。"
            },
            {
              "title": "費馬獨立編製的 60 題版",
              "text": "每個向度有 11 道正向題和 4 道反向題。費馬以 6.25 分為界選擇解讀內容，無法據此判斷兩項差異是否達統計顯著。"
            }
          ]
        },
        {
          "type": "note",
          "title": "同樣是 D / I，行為頻率也相同嗎？",
          "text": "假設兩個人的 S 和 C 都是 35 分。一個人的 D 和 I 是 85 和 80 分，另一個人是 55 和 50 分。兩份答卷的前兩項都相差 5 分，都會看到 D / I 的解讀。只看字母，就會忽略兩人在推進和表達上各有 30 分的差距。"
        }
      ]
    },
    {
      id: "disc-examples",
      variant: "comparisonCards",
      label: "最高分一樣，為什麼解讀不同？",
      title: "DISC 測驗結果怎麼看？",
      lead: "最高項告訴你，這次自評中哪類行為最常出現。把另外三項分別和最高項比較，就能看出哪些做法也常出現。最後，回想一次實際合作的經驗，看看當時你先做了什麼。",
      blocks: [
        {
          type: "profileCases",
          items: [
            {
              sample: "single-d",
              title: "D · 先決定下一步",
              text: "D 領先第二項 20 分。上次你拍板後，誰還有調整方案的空間？"
            },
            {
              sample: "tied-d-i",
              title: "D / I · 提案並邀請回應",
              text: "D 比 I 高 5 分。你提出想法後，哪個回饋改變了最後的決定？"
            },
            {
              sample: "tied-d-i-s-c",
              title: "四項接近 · 看場合",
              text: "最高與最低差 5 分，較難區分。回想例行交接和突然接到急件時的做法。"
            }
          ]
        },
        {
          type: "note",
          title: "依組合查看舊版指南",
          text: "以下連結保留 24 題版的同次數解讀。新版分數接近的組合中，仍可能有一項較高。"
        },
        {
          type: "links",
          items: [
            {
              label: "D / I",
              href: "/zh-TW/tests/explore/disc/results/tied-d-i"
            },
            {
              label: "D / S",
              href: "/zh-TW/tests/explore/disc/results/tied-d-s"
            },
            {
              label: "D / C",
              href: "/zh-TW/tests/explore/disc/results/tied-d-c"
            },
            {
              label: "I / S",
              href: "/zh-TW/tests/explore/disc/results/tied-i-s"
            },
            {
              label: "I / C",
              href: "/zh-TW/tests/explore/disc/results/tied-i-c"
            },
            {
              label: "S / C",
              href: "/zh-TW/tests/explore/disc/results/tied-s-c"
            },
            {
              label: "D / I / S",
              href: "/zh-TW/tests/explore/disc/results/tied-d-i-s"
            },
            {
              label: "D / I / C",
              href: "/zh-TW/tests/explore/disc/results/tied-d-i-c"
            },
            {
              label: "D / S / C",
              href: "/zh-TW/tests/explore/disc/results/tied-d-s-c"
            },
            {
              label: "I / S / C",
              href: "/zh-TW/tests/explore/disc/results/tied-i-s-c"
            },
            {
              label: "D / I / S / C",
              href: "/zh-TW/tests/explore/disc/results/tied-d-i-s-c"
            }
          ]
        }
      ]
    },
    {
      id: "disc-stories",
      variant: "showcaseGrid",
      "label": "一次表現能代表平常的風格嗎？",
      "title": "從八段歷史紀錄中，如何理解 DISC 行為風格？",
      "lead": "提出建議和上臺發言，可能是不同人做的事。富蘭克林建議代表簽署憲法，威爾遜代他宣讀講稿。對照 DISC 範例就能看到，前兩份答卷的 D 都是 83.3 分，I 卻相差 15 分。",
      "blocks": [
        {
          "type": "portraits",
          "items": [
            {
              "personId": "benjamin-franklin",
              "evidenceId": "e1",
              "displayName": "富蘭克林",
              "interest": "保留異議，提出建議",
              "activity": "富蘭克林在講稿中寫下疑慮，仍建議代表簽署共同文本。威爾遜代他宣讀。",
              "prompt": "有些細節還沒談妥時，你會先提議做哪一步？"
            },
            {
              "personId": "florence-nightingale",
              "evidenceId": "e1",
              "displayName": "南丁格爾",
              "interest": "讓差異看得見",
              "activity": "南丁格爾用不同顏色標出死因，把連續兩年的紀錄畫成兩張圖。",
              "prompt": "想讓夥伴注意到變化，你會先說結論，還是把兩組資料並排呈現？"
            },
            {
              "personId": "ada-lovelace",
              "evidenceId": "e2",
              "displayName": "洛芙蕾絲",
              "interest": "透過書信討論問題",
              "activity": "洛芙蕾絲與德摩根通信學習數學，留下從幾何到微積分的學習紀錄。",
              "prompt": "請別人幫忙時，你會如何說明自己卡在哪一步？"
            },
            {
              "personId": "marie-curie",
              "evidenceId": "e1",
              "displayName": "居禮夫人",
              "interest": "追查異常讀值",
              "activity": "礦石的放射性超出預期。居禮夫婦逐步處理礦料，分別量測各部分。",
              "prompt": "結果和預期不符時，你會先回頭核對哪一項？"
            },
            {
              "personId": "leonardo-da-vinci",
              "evidenceId": "e2",
              "displayName": "達文西",
              "interest": "辨認未完成的部分",
              "activity": "達文西離開佛羅倫斯時，受託繪製的祭壇畫還沒完成。後來利皮為同一座祭壇作畫。",
              "prompt": "臨時離開一個專案，你會如何讓接手的人知道還缺什麼？"
            },
            {
              "personId": "charles-darwin",
              "evidenceId": "e2",
              "displayName": "達爾文",
              "interest": "並列呈現兩份研究",
              "activity": "達爾文和華萊士各自完成的研究資料，由萊爾和胡克安排在同一場會議中宣讀。",
              "prompt": "兩個人各自想到類似的做法，你會如何向團隊介紹雙方的貢獻？"
            },
            {
              "personId": "cai-lun",
              "evidenceId": "e1",
              "displayName": "蔡倫",
              "interest": "把成果交給別人看",
              "activity": "《後漢書》記載，蔡倫用樹皮、麻頭、舊布和魚網造紙，隨後將成果呈報朝廷。",
              "prompt": "試出新做法後，你會先展示成品，還是先說明製作過程？"
            },
            {
              "personId": "james-watt",
              "evidenceId": "e1",
              "displayName": "瓦特",
              "interest": "拆開衝突的要求",
              "activity": "瓦特利用獨立的冷凝器讓蒸氣冷凝，同時讓汽缸保持高溫。",
              "prompt": "兩個要求難以同時滿足時，你會先排優先順序，還是試著分開處理？"
            }
          ]
        },
        {
          "type": "cards",
          "title": "如何把紀錄中的行動與自己的 DISC 結果對照？",
          "columns": 3,
          "items": [
            {
              "title": "寫下行動",
              "text": "上次討論卡住時，你說了哪句話？例如「先試一天，明早再看結果」。"
            },
            {
              "title": "找一次例外",
              "text": "另一次討論時，你有沒有等夥伴先說完，才提出自己的做法？"
            },
            {
              "title": "比較條件",
              "text": "兩次的期限、分工和決定權有何不同？哪種做法在最近三個月更常出現？"
            }
          ]
        }
      ]
    },
    {
      id: "questionnaire-method",
      variant: "scoring",
      "label": "原始分數如何換算成 0–100 分？",
      "title": "DISC 報告裡的分數怎麼算？",
      "lead": "答完 60 題後，系統分別計算 D、I、S、C 四項分數。每個向度有 15 題，其中 11 題正向計分，4 題反向計分。",
      "blocks": [
        {
          "type": "transformScore",
          "steps": [
            {
              "label": "先統一計分方向",
              "text": "五個頻率選項從 1 到 5。正向題保留原值，反向題用 6 減去所選數值。同樣選「很少」（2），正向題計 2 分，反向題計 4 分。作答時依題目原意選擇即可。"
            },
            {
              "label": "加總同一向度的 15 題",
              "text": "統一方向後，每題最低 1 分，最高 5 分。這份答卷的 D 有 10 題計 4 分、5 題計 5 分，合計 65 分。"
            },
            {
              "label": "將原始分數換算到 0–100 的刻度",
              "text": "15 題最低合計 15 分，最高 75 分。先減去起點 15，再除以全距 60，最後乘以 100。D 的原始分數 65 換算後約為 83.3 分。"
            }
          ],
          "result": "10 × 4 + 5 × 5 = 65"
        }
      ]
    },
    {
      id: "disc-context",
      variant: "stageComparison",
      "label": "換了職務，再測一次會一樣嗎？",
      "title": "DISC 行為風格會隨工作情境改變嗎？",
      "lead": "籌備活動時，你可能先敲定時間、分配人力。到了驗收階段，你又會逐筆比對名單和報名表。回想最近三個月，哪類任務花的時間比較多？這會影響你回答頻率題時想起哪些事。",
      "blocks": [
        {
          "type": "contextComparison",
          "items": [
            {
              "sample": "single-d",
              "title": "籌備分工",
              "text": "安排時間與分工"
            },
            {
              "sample": "single-c",
              "title": "交付驗收",
              "text": "核對名單與版本"
            }
          ]
        },
        {
          "type": "links",
          "items": [
            {
              "href": "/zh-TW/articles/disc-behavior-under-work-pressure",
              "label": "壓力下的行為變化"
            }
          ]
        },
        {
          "type": "cards",
          "columns": 2,
          "items": [
            {
              "title": "先確認版本和單位",
              "text": "舊版 24 題記錄二選一的選擇次數，新版 60 題分別列出四項頻率分數。兩種讀數不能直接相減。"
            },
            {
              "title": "再確認行動機會",
              "text": "上個月主持六次例會，這個月只列席一次。可以找兩次都由你主持的會議，比較你在什麼時候主動提出方案。"
            }
          ]
        }
      ]
    },
    {
      id: "disc-cooperation",
      variant: "toolsCompare",
      label: "溝通練習",
      title: "團隊溝通卡住時，怎麼用 DISC？",
      lead: "比如，你在 D（推進處理）上得分較高，習慣一開會就提案。下次提完建議，留一分鐘問同事還有什麼顧慮。會後看看，哪一則回饋真的改變了原本的提案？",
      blocks: [
        {
          type: "table",
          title: "六種測驗的題量、關注點和使用場景",
          columns: [
            "測驗與題量",
            "想弄清的問題",
            "解讀重點",
            "適合用來做什麼"
          ],
          rows: [
            [
              "DISC · 60 題",
              "我在合作時常怎麼做？",
              "四種行為的自評頻率",
              "調整下次會議的提問和分工"
            ],
            [
              "大五人格 · 90 題",
              "我在不同場合有哪些一貫傾向？",
              "五項連續特質及其側面",
              "比較工作和生活中的計劃習慣"
            ],
            [
              "MBTI · 93 / 144 題",
              "我習慣怎樣獲取資訊、做決定？",
              "四組偏好及類型描述",
              "討論先看細節還是先聽全貌"
            ],
            [
              "九型人格 · 105 題",
              "我為什麼反覆在意同一件事？",
              "可能的動機與候選類型",
              "回想自己堅持檢查的原因"
            ],
            [
              "何倫碼 · 60 題",
              "哪些工作活動吸引我？",
              "六類職業興趣",
              "挑選想嘗試的專案任務"
            ],
            [
              "生涯規劃 · 94 題",
              "哪些方向值得進一步瞭解？",
              "興趣與現實條件的匹配",
              "列出備選方向和待核實條件"
            ]
          ]
        },
        {
          type: "links",
          items: [
            {
              href: "/zh-TW/articles/disc-d-vs-c-project-decision",
              label: "D 與 C 如何訂交件條件"
            },
            {
              href: "/zh-TW/articles/disc-i-and-s-meeting-follow-through",
              label: "I 與 S 如何銜接會後工作"
            },
            {
              href: "/zh-TW/articles/disc-delegation-brief-for-managers",
              label: "交辦工作與授權範圍"
            }
          ]
        }
      ]
    },
    {
      id: "disc-steps",
      variant: "steps",
      "label": "從作答到四向度行為報告",
      "title": "如何完成 60 題 DISC 測驗？",
      "lead": "預留約 5–8 分鐘，回想近三個月和別人一起完成任務的經驗。60 題每次顯示一題，選好後自動進入下一題。免註冊，送出後可免費查看 D、I、S、C 四項分數和基本解讀。",
      "blocks": [
        {
          "type": "cards",
          "columns": 3,
          "items": [
            {
              "title": "依平常的頻率作答",
              "text": "每題有五個選項，從「幾乎從不」到「幾乎總是」。如果你在公司和家裡的做法不同，請選一個常見的合作情境，整份問卷都以這個情境為準。",
              "fields": [
                {
                  "label": "試答第 1 題",
                  "text": "「新任務還沒有人接手時，我會提議先從哪一步做起。」回想最近幾次分工。即使上週主動提議過一次，平常多半等別人先開口，也可以選「很少」。"
                }
              ]
            },
            {
              "title": "檢查答案，送出計分",
              "text": "想改答案，可以點「上一題」。答完第 60 題後，在「檢查答案」裡點題號修改，確認後再送出。系統會先統一正向題和反向題的計分方向，再將各向度的 15 題換算為 0–100 分。",
              "link": {
                "href": "#questionnaire-method",
                "label": "查看完整計分方式"
              }
            },
            {
              "title": "先看最高分，再比較分差",
              "text": "找出最常採取的做法，再看看哪幾項分數相近。上次討論時，你提案後有沒有邀請同事補充意見？想看更多合作情境和溝通練習，可另購單次進階報告。",
              "fields": [
                {
                  "label": "報告範例",
                  "text": "公開範例中，D 得 83.3 分，I 得 78.3 分。兩項只差 5 分，報告會將推進處理和表達帶動放在一起解讀。"
                }
              ]
            }
          ],
          "variant": "steps"
        },
        {
          "type": "start",
          "reassurance": "約 5–8 分鐘 · 免註冊 · 免費查看四向度分數"
        }
      ],
      tone: "dark"
    },
    {
      id: "questionnaire-reading-scope",
      variant: "evidenceBoundary",
      label: "分差與解讀範圍",
      title: "DISC 分數差多少會一起解讀？",
      lead: "費馬 DISC 測驗會將與最高分相差 6.25 分以內的向度一起解讀。例如 D 得 80 分、I 得 75 分，相差 5 分，報告就會同時解讀 D 和 I。最高分仍是 D。",
      blocks: [
        {
          type: "stepRuler",
          title: "與最高項的分差 · 局部刻度 0–10 分",
          inside: "同組 · 差 0–3 個原始分",
          outside: "組外 · 差 4 個原始分以上",
          caption: "圓點代表一起解讀，方點代表超出範圍。原始分差從 3 增至 4，換算後的分差就從 5 增至約 6.67，跨過金色虛線。"
        },
        {
          type: "note",
          title: "組合換了，行為就變了嗎？",
          text: "一題的答案改動一格，就可能讓 I 跨過分界。6.25 分決定報告採用哪段解讀，無法說明差距是否超出測量誤差，也無法證明行為明顯改變。"
        },
        {
          type: "note",
          title: "80 分代表贏過八成的人嗎？",
          text: "80 分代表這份答卷在量尺上的位置。費馬 DISC60 沒有可供群體排名的公開代表性常模，分數高低也無法判定誰更適合帶領團隊。"
        },
      ]
    },
    {
      id: "disc-evidence",
      variant: "actionPlan",
      label: "研究與實作",
      "title": "線上 DISC 測驗準嗎？能預測工作表現嗎？",
      "lead": "這份測驗能幫你整理近三個月在團隊裡常用的做法。至於你能否如期完成工作、帶好團隊，單憑四項自評分數無法判斷。費馬 DISC60 目前沒有可公開報告的代表性人群常模、信度係數或工作績效預測資料。",
      "blocks": [
        {
          "type": "evidenceScope",
          "items": [
            {
              "title": "兩種題型的分數能互換嗎？",
              "sample": "103 名大學生",
              "contrast": "同一批學生完成兩個版本的 DISCUS",
              "finding": "自比式讓人比較自己的不同傾向，常模式讓人分別評估各項。研究發現，兩個版本的結果並不等同。",
              "limit": "如果你做過舊版成對選擇題，請把當時的選擇次數和這次的頻率分開看。兩者相減，算不出你進步多少。",
              "source": {
                "href": "https://doi.org/10.1111/1467-9450.00253",
                "label": "Martinussen 等人（2001）"
              }
            },
            {
              "title": "換個方向問，回答就更準嗎？",
              "sample": "700 名受訪者",
              "contrast": "MFI-20 疲勞問卷中的兩類題目",
              "finding": "研究者比較了同向和混合措辭的題組，未發現反向措辭能防止作答偏差。",
              "limit": "讀到「計畫突然改變時，我會等別人指示下一步」，就依自己等待指示的頻率作答。計分方向由系統處理。",
              "source": {
                "href": "https://doi.org/10.1371/journal.pone.0068967",
                "label": "van Sonderen 等人（2013）"
              }
            }
          ]
        },
        {
          "type": "note",
          "title": "想判斷交接是否清楚，可以看什麼？",
          "text": "假如你常常先提案，團隊卻總在會後追問「到底誰來做」，試著在散會前補全下面四項。第二天請接手的人複述，看看雙方記住的內容是否一致。"
        },
        {
          type: "readingList",
          title: "舊版指南引用資料",
          references: [
            {
              href: "https://www.everythingdisc.com/EverythingDiSC/media/SiteFiles/Assets/History/Everything-DiSC-Research-Report.pdf",
              label: "Wiley · Everything DiSC 產品研究報告"
            },
            {
              href: "https://doi.org/10.1111/1467-9450.00253",
              label: "Martinussen 等人 · DISCUS 兩種作答形式比較"
            },
            {
              href: "https://inskru.com/idea/-Mo92H9lGEhATD1OwjvT/",
              label: "Inskru · 用四種動物命名的課堂活動"
            }
          ]
        }
      ]
    },
    {
      id: "disc-questions",
      variant: "faq",
      label: "開始前還想知道什麼？",
      title: "DISC 測驗常見問題",
      lead: "從免費結果包含哪些內容，到換職務後是否需要重測，這裡整理了八個常見問題。",
      blocks: []
    }
  ],
  faq: [
    {
      question: "DISC 測驗免費嗎？能看哪些結果？",
      answer: "費馬 DISC 測驗聚焦於過去三個月你與人合作時的行為。作答免註冊，也不用填電子信箱。答完 60 題並送出後，就能免費查看 D、I、S、C 四項分數、行為風格組合和基本解讀。想進一步了解合作情境和溝通練習，可以另購單次進階報告。",
    },
    {
      question: "DISC 測驗要多久？中途能繼續嗎？",
      answer: "費馬 DISC 共 60 題，約需 5–8 分鐘。瀏覽器允許儲存時，未送出的答案從上次儲存起在原分頁保留最多 24 小時。重新整理後通常可以繼續作答，關閉分頁、切換帳號或更換裝置後可能無法還原。",
    },
    {
      question: "DISC 得 75 分，表示贏過 75% 的人嗎？",
      answer: "不能這樣解讀。費馬 DISC 的 75 分表示該向度的 15 題統一計分方向後，平均每題得 4 分。四個向度各自換算成 0–100 分，合計可能超過 100 分。光看這份報告，無法知道你在群體中的排名。",
    },
    {
      question: "報告裡同時出現 D 和 I，哪一項比較高？",
      answer: "D / I 表示報告會一起解讀推進處理和表達帶動，兩項仍可能有高低之分。費馬會列出與最高分相差 6.25 分以內的向度。假如 D 得 80 分、I 得 75 分，D 仍然較高。原始總分相同才算並列。",
    },
    {
      question: "四項分數相近，代表我什麼都擅長嗎？",
      answer: "四項分數接近，表示你在這次自評中，對四類行為出現頻率的評分相近，無法據此判斷能力。先看四項都高、都低，或都落在中間，再回想一次沒人分工的會議。當時你先提案、詢問意見，還是主動接手？",
    },
    {
      question: "可以用 DISC 分數決定錄取誰嗎？",
      answer: "不建議把 DISC 分數當成錄取門檻。例如 D 分數高，表示求職者自評比較常推動決策，無法據此判斷能否帶好團隊。可以請對方談談專案延誤時怎麼安排分工，再搭配工作實作和實際成果評估。",
    },
    {
      question: "費馬 DISC 和 Everything DiSC® 是同一套題目嗎？",
      answer: "費馬 DISC 和 Everything DiSC® 是兩款不同的產品。費馬採用自行設計的 60 道行為頻率題，有自己的計分方式與報告。即使都使用 D、I、S、C 四個字母，分數也不能直接換算。若課程指定版本，請先向主辦單位確認。",
    },
    {
      question: "換了職務，多久後再做 DISC 測驗合適？",
      answer: "換職務後，工作內容和合作對象變了，DISC 分數也可能改變。費馬沒有規定固定的重測週期。若想了解新職務上的習慣，可以等累積約三個月的經驗再測。比較報告時，先確認題本相同，再看看哪些任務有變化。",
    },
  ],
  closing: {
    title: "從一次真實合作開始",
    subtitle: "回想過去三個月與人合作的經驗，花約 5–8 分鐘回答 60 題。送出後即可免費查看四項分數、行為風格組合和基本解讀。",
    trustBadges: [
      "60 題",
      "基本結果免費",
      "免註冊"
    ]
  }
};
