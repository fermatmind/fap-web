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
    eyebrow: "行為頻率自評 · 60 題",
    title: "免費 DISC 行為風格測驗",
    subtitle: "團隊卡關時，你通常先做什麼？",
    subtitlePlacement: "outside",
    intro: "回想近三個月的工作或分組經驗。你會先定下進度、邀大家說說看、確認夥伴能不能配合，還是核對交件條件？看看哪些做法常一起出現。",
    secondaryCta: {
      href: "/zh-TW/reports/samples/disc?version=2",
      label: "看完整報告範例"
    },
    trustBadges: [
      "免註冊",
      "基本結果免費",
      "預估 5–8 分鐘"
    ]
  },
  start: "開始免費 DISC 測驗",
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
      label: "免費結果",
      title: "作答完可以看到什麼？",
      lead: "答完 60 題，免費查看四項行為頻率分數和基本解讀。打開範例，試著從兩個相近的分數找出一場值得回顧的討論。",
      blocks: [
        {
          type: "profilePreview",
          title: "模擬報告 · D 和 I",
          checklist: [
            "四項各自以 0–100 分呈現，可能同時偏高，也可能一起偏低。",
            "先看最高項，再比一比分數差多少。上次你提案時，有留多少時間聽別人的意見？",
            "想看更多情境、溝通練習和 PDF，可以單次購買進階報告。"
          ],
          caption: "D 為 83.3 分，I 為 78.3 分。雖然 D 較高，兩項只差 5 分，適合一起看。"
        }
      ]
    },
    {
      id: "questionnaire-purpose",
      variant: "structure",
      label: "測量範圍",
      title: "這份 DISC 測驗在問什麼？",
      lead: "費馬用四個面向整理你自評的行為頻率。每題問一種做法，從「幾乎從不」到「幾乎總是」選一項。五種情境都涵蓋四個面向。",
      blocks: [
        {
          type: "modules",
          label: "60 題 · 每個面向在每種情境各有 3 題",
          items: [
            {
              title: "D · 推進處理",
              text: "怎麼讓決定變成行動？",
              count: 15,
              countLabel: "15 題"
            },
            {
              title: "I · 表達帶動",
              text: "討論時，怎麼讓別人聽到你的想法？",
              count: 15,
              countLabel: "15 題"
            },
            {
              title: "S · 穩定支援",
              text: "合作時，如何讓大家跟得上進度？",
              count: 15,
              countLabel: "15 題"
            },
            {
              title: "C · 規範核對",
              text: "交件前，如何確認符合要求？",
              count: 15,
              countLabel: "15 題"
            }
          ]
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              title: "回想最近的經驗",
              text: "開始分工、交換意見、持續合作、臨時變動、交件檢查，哪一種最容易想起實例？"
            },
            {
              title: "解讀限於行為",
              text: "這份自評無法用來做臨床診斷、篩選求職者或評比能力。",
              link: {
                href: "#questionnaire-method",
                label: "查看計分方式"
              }
            }
          ]
        }
      ]
    },
    {
      id: "disc-directions",
      variant: "dimensionSpectrum",
      label: "四個面向",
      title: "同一場會議，四個面向各在意什麼？",
      lead: "活動週五開放報名，卻臨時少了一位志工。這四句話可能都出自同一個人。上次你問了哪一句？漏掉了哪一句？",
      blocks: [
        {
          type: "cards",
          columns: 4,
          items: [
            {
              title: "今天先決定哪件事？",
              text: "先敲定開放時間，再確認誰可以調整名額。",
              badge: "D · 推進",
              link: {
                href: "/zh-TW/tests/explore/disc/results/single-d",
                label: "D 面向指南"
              }
            },
            {
              title: "還有其他辦法嗎？",
              text: "先提一個備案，邀還沒發言的人補充。",
              badge: "I · 表達",
              link: {
                href: "/zh-TW/tests/explore/disc/results/single-i",
                label: "I 面向指南"
              }
            },
            {
              title: "誰方便接這個班？",
              text: "問清楚大家有空的時段，預留交接時間。",
              badge: "S · 支持",
              link: {
                href: "/zh-TW/tests/explore/disc/results/single-s",
                label: "S 面向指南"
              }
            },
            {
              title: "名單要怎麼核對？",
              text: "先試填一次，核對報名上限和公告是否一致。",
              badge: "C · 核對",
              link: {
                href: "/zh-TW/tests/explore/disc/results/single-c",
                label: "C 面向指南"
              }
            }
          ]
        },
        {
          type: "note",
          title: "閱讀舊版指南",
          text: "四篇單項指南和下方組合指南保留舊版 24 題的選擇次數範例。這一版請看 60 題的各項分數與分差。"
        }
      ]
    },
    {
      id: "disc-framework",
      variant: "framework",
      label: "測量架構",
      title: "60 題如何整理成 15 種解讀組合？",
      lead: "先保留四項分數，再依照各項與最高分的差距選擇解讀內容。同樣的組合，實際分數和做法仍可能不同。",
      blocks: [
        {
          type: "funnel",
          items: [
            {
              title: "60 個行為項目",
              text: "依近三個月的頻率分成五級作答。"
            },
            {
              title: "4 項獨立分數",
              text: "每項 15 題，各自換算為 0–100 分。"
            },
            {
              title: "15 種組合",
              text: "4 個單項、6 個雙項、4 個三項及 1 個四項組合。"
            }
          ],
          sources: [
            {
              title: "架構的用途",
              text: "DISC 提供描述行為的詞彙，方便討論怎麼分工、表達意見。"
            },
            {
              title: "費馬的設計",
              text: "題目和組合規則由費馬自訂。Everything DiSC® 是另一套產品，相關研究無法證明本版效度。"
            }
          ]
        }
      ]
    },
    {
      id: "disc-examples",
      variant: "comparisonCards",
      label: "模擬作答 · 0–100 分",
      title: "一項突出或多項接近，怎麼讀？",
      lead: "三份模擬結果用相同刻度。每一項都直接跟最高分比，不能只看相鄰兩項的差距就一路併入。",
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
      label: "史料中的行動",
      title: "一件事能看出一個人的風格嗎？",
      lead: "點開人物照片或畫像，核對當時的記錄。單次行動只能說明那個場合發生了什麼，無法代替本人作答或判定類型。",
      blocks: [
        {
          type: "portraits",
          items: [
            {
              personId: "benjamin-franklin",
              evidenceId: "e1",
              interest: "說出保留意見",
              activity: "1787 年，富蘭克林在講稿中說明疑慮，也建議代表簽署共同文本。"
            },
            {
              personId: "florence-nightingale",
              evidenceId: "e1",
              interest: "讓差異一目了然",
              activity: "南丁格爾用兩張圖區分不同死因，讓人對照連續兩年的紀錄。"
            },
            {
              personId: "ada-lovelace",
              evidenceId: "e2",
              interest: "透過通信學習",
              activity: "洛芙蕾絲透過書信跟德摩根學數學，內容涵蓋幾何和微積分。"
            },
            {
              personId: "marie-curie",
              evidenceId: "e1",
              interest: "追查異常讀值",
              activity: "礦石的放射性超出預期，居禮夫婦逐步處理礦料，分別量測。"
            },
            {
              personId: "leonardo-da-vinci",
              evidenceId: "e2",
              interest: "尚未完成的委託",
              activity: "達文西離開佛羅倫斯時，受託繪製的祭壇畫仍未完成。後來利皮為同一座祭壇作畫。"
            },
            {
              personId: "charles-darwin",
              evidenceId: "e2",
              interest: "一起發表研究",
              activity: "1858 年，達爾文與華萊士各自完成的研究資料在同一場會議宣讀。"
            },
            {
              personId: "cai-lun",
              evidenceId: "e1",
              interest: "呈報試製成果",
              activity: "《後漢書》記載蔡倫用樹皮、麻頭、舊布和魚網造紙，再向朝廷呈報。"
            },
            {
              personId: "james-watt",
              evidenceId: "e1",
              interest: "分開處理衝突條件",
              activity: "瓦特利用獨立冷凝器，讓蒸氣冷凝的同時，汽缸仍能保溫。"
            }
          ]
        },
        {
          type: "note",
          title: "換成自己的例子",
          text: "寫下上次開會時你說的一句話，再寫大家聽完後做了什麼。會議紀錄找得到這兩件事嗎？"
        }
      ]
    },
    {
      id: "questionnaire-method",
      variant: "scoring",
      label: "計分方式",
      title: "15 題怎麼換算成一項分數？",
      lead: "每個面向有 11 題正向題與 4 題反向題。先統一計分方向，再加總。以範例中 D 的原始總分 65 分試算。",
      blocks: [
        {
          type: "transformScore",
          steps: [
            {
              label: "01 · 反向計分",
              text: "正向保留 1–5 分。反向以 6 減掉選項值，選 2 計 4 分。"
            },
            {
              label: "02 · 分項加總",
              text: "同一面向的 15 題加起來，最低 15 分、最高 75 分。"
            },
            {
              label: "03 · 換算分數",
              text: "總分減 15，除以 60 再乘 100。顯示到小數點後一位。"
            }
          ],
          result: "D = (65 − 15) ÷ 60 × 100 ≈ 83.3"
        },
        {
          type: "note",
          title: "先檢查漏答",
          text: "答完 60 題才會計算。若連續選同一個選項，回頭看題意是否換了方向。"
        }
      ]
    },
    {
      id: "disc-context",
      variant: "stageComparison",
      label: "情境比較",
      title: "換了任務，做法會跟著變嗎？",
      lead: "比較兩份模擬作答。想像你輪流負責活動籌備和最後驗收，哪些做法有機會重複出現？這兩張圖只示範讀法，沒有追蹤特定個人。",
      blocks: [
        {
          type: "contextComparison",
          items: [
            {
              sample: "single-d",
              title: "籌備時 · 決定分工",
              text: "D 為 83.3 分。日期快到了，你是否常主動敲定負責人？"
            },
            {
              sample: "single-c",
              title: "驗收時 · 核對細節",
              text: "C 為 83.3 分。交件前，你有多少機會核對版本和名單？"
            }
          ]
        },
        {
          type: "links",
          items: [
            {
              href: "/zh-TW/articles/disc-behavior-under-work-pressure",
              label: "急件前後的溝通差異"
            }
          ]
        }
      ]
    },
    {
      id: "disc-cooperation",
      variant: "toolsCompare",
      label: "溝通練習",
      title: "怎麼把分數用在下一次合作？",
      lead: "找一件還沒進展的事，問對方現在最需要哪項資訊。就算兩人分數相近，喜歡的溝通方式也可能不同。",
      blocks: [
        {
          type: "table",
          title: "報名公告發出前的三次確認",
          columns: [
            "卡關之處",
            "可以這樣問",
            "留下什麼"
          ],
          rows: [
            [
              "等人決定",
              "最晚幾點要決定是否開放？",
              "決定的人與時間"
            ],
            [
              "等回覆",
              "哪一項你還沒機會表達意見？",
              "一項修改建議"
            ],
            [
              "怕有遺漏",
              "誰方便接手核對最後一版名單？",
              "交接時間和版本編號"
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
      label: "正式作答",
      title: "如何用約 5–8 分鐘完成？",
      lead: "時間為預估值。共 10 組，每組 6 題。依近三個月實際做過的事作答，保留一點時間檢查不確定的選項。",
      blocks: [
        {
          type: "cards",
          columns: 3,
          items: [
            {
              title: "選定情境",
              text: "先想想合作的對象和當時的任務。"
            },
            {
              title: "依頻率作答",
              text: "每題選一項，可以回頭修改，依提示補答。"
            },
            {
              title: "查看結果",
              text: "送出後免費看四項分數，挑一個情境試試看。"
            }
          ],
          variant: "steps"
        },
        {
          type: "start"
        }
      ],
      tone: "dark"
    },
    {
      id: "questionnaire-reading-scope",
      variant: "evidenceBoundary",
      label: "分差刻度",
      title: "差幾分會放在一起解讀？",
      lead: "費馬將與最高項相差 6.25 分以內的面向放在一起解讀。原始總分相同才是同分，分組前不會先將分數四捨五入。",
      blocks: [
        {
          type: "stepRuler",
          title: "與最高項的分差 · 局部刻度 0–10 分",
          inside: "同組 · 差 0–3 個原始分",
          outside: "組外 · 差 4 個原始分以上",
          caption: "1 個原始分約等於 1.6667 分。差 3 個是 5 分，差 4 個約為 6.67 分，超過 6.25 分的界線。圖上刻度取到小數點後兩位。"
        },
        {
          type: "note",
          title: "小幅變化也可能換組",
          text: "6.25 分用來選擇解讀內容，不代表統計顯著性或測量誤差。靠近界線時，先看實際分數和具體做法。"
        }
      ]
    },
    {
      id: "disc-evidence",
      variant: "actionPlan",
      label: "研究與實作",
      title: "哪些結論還需要自己確認？",
      lead: "兩項研究提醒我們注意作答形式和題意。研究採用其他問卷，無法提供費馬 DISC60 的信度、效度或常模。",
      blocks: [
        {
          type: "evidenceScope",
          items: [
            {
              title: "作答形式會影響比較",
              sample: "103 位大學生 · DISCUS",
              contrast: "自比式和常模式版本",
              finding: "兩個版本的測量結果不等值",
              limit: "舊版次數和新版頻率分數要分開看，不能相減來表示進步幅度。",
              source: {
                href: "https://doi.org/10.1111/1467-9450.00253",
                label: "Martinussen 等人（2001）"
              }
            },
            {
              title: "留意反向敘述",
              sample: "700 位受訪者 · MFI-20 疲勞量表",
              contrast: "比較同向與混合方向的題目",
              finding: "未發現反向措辭能防止作答偏誤的證據",
              limit: "讀完整句話再選頻率。反向計分無法保證回答準確。",
              source: {
                href: "https://doi.org/10.1371/journal.pone.0068967",
                label: "van Sonderen 等人（2013）"
              }
            }
          ]
        },
        {
          type: "note",
          title: "留一張交接紀錄",
          text: "下次開完會，寫下誰要在何時完成哪件事，請接手的人用自己的話說一次。兩天後對照進度，改寫一句不夠清楚的說明。"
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
      label: "常見問題",
      title: "作答與報告常見問題",
      lead: "開始前，先確認進度怎麼保存、哪些內容免費，以及分數適合用在哪裡。",
      blocks: []
    }
  ],
  faq: [
    {
      question: "DISC 測驗免費嗎？",
      answer: "不用註冊或填寫電子郵件就能作答。四項分數、結果組合和基本解讀免費，進階報告可單次購買。"
    },
    {
      question: "重新整理後能接著作答嗎？",
      answer: "瀏覽器允許儲存時，未送出的進度會在目前分頁保留最多 24 小時。關閉分頁或換裝置後可能無法接續。"
    },
    {
      question: "75 分代表贏過 75% 的人嗎？",
      answer: "不代表。75 分表示這個面向計分後平均為 4。四項各自換算，總和不一定是 100。"
    },
    {
      question: "分數相近就算並列嗎？",
      answer: "原始總分相同才算同分。分數相近可以一起看，仍保留各自的實際分數。"
    },
    {
      question: "四項都很接近代表什麼？",
      answer: "這次作答較難區分四個面向。回想實際分工和情境，無法光憑分數接近就判斷能力或適應力。"
    },
    {
      question: "可以用 DISC 決定錄取誰嗎？",
      answer: "不行。適合用來討論工作交接或溝通習慣，不能取代職能評估或臨床診斷。"
    },
    {
      question: "這是 Everything DiSC® 嗎？",
      answer: "這是費馬自行設計的 60 題行為頻率自評，與 Everything DiSC® 分屬不同產品。"
    }
  ],
  closing: {
    title: "從一次真實合作開始",
    subtitle: "想一件最近一起完成的事，再選出自己平常會採取的做法。",
    trustBadges: [
      "免註冊",
      "基本結果免費",
      "預估 5–8 分鐘"
    ]
  }
};
