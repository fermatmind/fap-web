import { discHistory, historyLink } from "./history";
import type { DiscFlagshipContent } from "../schema";

export const discZh: DiscFlagshipContent = {
  locale: "zh",
  brand: "DISC 行为风格",
  title: "免费 DISC 行为风格测试（60 题）｜四维分数与沟通建议",
  description: "用 60 道行为频率题回顾最近三个月的协作经历。预计 5–8 分钟，免注册，免费查看 D、I、S、C 四项分数和接近方向的基础解读。深度报告可按次选购。",
  hero: {
    breadcrumb: {
      home: {
        href: "/zh",
        label: "费马测试"
      },
      tests: {
        href: "/zh/tests",
        label: "全部测评"
      },
      label: "面包屑导航"
    },
    eyebrow: null,
    title: "免费 DISC 测试",
    titleSuffix: { prefix: "", text: "从四维分数看懂" },
    subtitle: "你的行为风格",
    subtitlePlacement: "inside",
    intro: "团队迟迟定不下来，你会先提方案、听意见、协调分工，还是核对风险？回想近三个月的合作经历，回答 60 道题，免费查看 D、I、S、C 四项分数和基础解读。深度报告可按次选购。",
    secondaryCta: {
      href: "/zh/reports/samples/disc?version=2",
      label: "查看报告样张"
    },
    trustBadges: [
      "无需注册",
      "基础结果免费",
      "预计 5–8 分钟"
    ]
  },
  start: "免费开始 60 题测试",
  toc: "本页目录",
  sections: "章",
  swipe: "左右滑动查看全部列",
  preview: {
    title: "报告预览 · 模拟作答",
    tabs: [
      "单项突出",
      "两项接近",
      "四项接近"
    ]
  },
  chapters: [
    {
      id: "questionnaire-results",
      variant: "resultShowcase",
      "label": "为什么要做 DISC 测试？",
      "title": "DISC 测试能告诉你什么？",
      "lead": "DISC 测试帮你看清，和别人一起做事时，你更常推动决定、带动讨论、支持同伴，还是核对细节。回答 60 道题后，你可以免费查看四项分数和基础解读。",
      "blocks": [
        {
          "type": "profilePreview",
          "title": "行为风格剖面",
          "context": "同样是开会时第一个发言，有人先说“今天就定下来”，有人先问“还有谁有不同想法？”如果这两句话你都常说，单看最高分就会漏掉一半线索。",
          "checklist": [
            {
              "label": "看你怎样推动决定",
              "text": "遇到分歧，你会先提出一个能执行的方案，还是多听几个人的意见？样张里 D 和 I 都靠前，提方案和邀请回应可以接连发生。"
            },
            {
              "label": "看你怎样应对进度落后",
              "text": "有人说“这周做不完”，你会先协调人手，还是先核实哪些任务必须交付？S 和 C 分别记录这两类做法出现的频率。"
            },
            {
              "label": "分清行为频率和能力",
              "text": "四项各按 0–100 分计算。样张里 S 得 46.7 分，说明这位答题者自评支持同伴的频率低于主动提方案的频率。仅凭这个分数，无法判断他是否可靠。"
            },
            {
              "label": "把结果用到下一次沟通",
              "text": "如果你经常先给方案，下一次可以追问一句“哪条信息会让我们改变决定？”再看看讨论有没有带来实际调整。"
            }
          ],
          "caption": "I 与最高项 D 相差 5 分，在这份测试的 6.25 分范围内。读作 D / I，既看如何推进决定，也看如何邀请别人参与。"
        }
      ]
    },
    {
      id: "questionnaire-purpose",
      variant: "structure",
      "label": "DISC 的起源与测量方式",
      "title": "什么是 DISC 行为风格测试？",
      "lead": "DISC 行为风格测试是一份自评问卷。你回想最近三个月的合作经历，按频率回答自己做过哪些事。D、I、S、C 分别对应推进处理、表达带动、稳定支持和规范核对。一个人可以在四个方向上都很主动。",
      "blocks": [
        {
          "type": "timeline",
          "counts": [
            15,
            15,
            15,
            15
          ],
          "question": "从四种行为到一份问卷，DISC 经历了什么？",
          "context": [
            "1928 年，心理学家威廉·马斯顿在《常人的情绪》中讨论人如何回应周围环境。他提出了四种反应方式，却没有编写一套测试题。今天常见的 DISC 问卷是后来才出现的。",
            "20 世纪中期，沃尔特·克拉克让人从一组形容词中挑出符合自己的词，再用马斯顿的思路解释结果。后来的报告开始比较两个人的行为风格，也用具体的领导和冲突场景帮助读者理解自己的反应。下图追溯其中一条产品发展路线。 "
          ],
          "nodes": discHistory([
            "提出四种反应方式",
            "用形容词描述自己",
            "修订问卷题目",
            "对照两个人的行为风格",
            "分析领导行为",
            "探讨如何处理冲突"
          ]),
          "scrollHint": "左右滑动，查看全部 6 个节点 →",
          "caption": "从行为理论到商业测评，1928–2017 年。点选节点可查阅来源。费马 60 题版独立计分。",
          "reading": {
            "historyLink": historyLink("查阅 DiSC 发展史（PDF）↗"),
            "interpretation": {
              "title": "同样是 D 得 83.3 分，为什么一份写 D，另一份写 D / I？",
              "text": "假设两个人都常在讨论停滞时提出下一步。一个人说“先试一周”，另一个人说完又问“谁看到了我漏掉的风险？”两人的推进分数可以相同，邀请别人参与的频率却可能不同。把 I 放回同一条刻度，就能看出区别。"
            },
            "comparison": {
              "labels": [
                "样张一 · 单项突出",
                "样张二 · 两项接近"
              ],
              "example": "D 83.3　I 63.3",
              "point": {
                "label": "I 与 D",
                "value": 83.3
              },
              "peer": 78.3,
              "peerJoiner": " 和 ",
              "unit": "得分",
              "caption": "两份模拟答卷的 S 均为 46.7，C 均为 60.0。图中只改变了 I 的分数。0–100 表示自评行为频率，无法据此推算人群排名。"
            },
            "takeaway": {
              "title": "分数低，就代表做不好吗？",
              "text": "一个人在会上很少主动发言，却可能在会后逐一确认分工。要判断他有没有把事情说清楚，还得看同伴是否知道下一步该做什么。自评频率无法替代能力评估，也不适合用来筛选求职者或作临床诊断。"
            },
            "glossary": {
              "label": "看同一件事的四种回应 →",
              "href": "#disc-directions"
            }
          },
          "measures": {
            "title": "D 单独解读",
            "text": "两项相差 20 分。在这份答卷里，提出行动方案比带动讨论更常见。"
          },
          "limits": {
            "title": "D 和 I 一起解读",
            "text": "两项只差 5 分，落在 6.25 分的解读范围内。主动提议和邀请回应都值得留意。"
          },
          "design": {
            "title": "DISC 测试一定要做 60 题吗？",
            "text": "不同版本的题量和答法各有不同。费马版用五档频率作答，从“几乎从不”到“几乎总是”。每个维度各有 15 题，分别覆盖启动任务、表达意见、持续合作、应对变化和交付复核，每类情境各有 3 题。"
          },
          "scoring": {
            "label": "看一道题怎样计分 →",
            "href": "#questionnaire-method"
          }
        }
      ]
    },
    {
      id: "disc-directions",
      variant: "dimensionSpectrum",
      "label": "分数越高越好吗？",
      "title": "DISC 四个维度的分数代表什么？",
      "lead": "D、I、S、C 各有一条 0–100 分的刻度。分数越高，表示你在最近三个月越常采用这类做法。四项可以同时很高，也可以同时很低。高低没有优劣之分。假设周五就要开放活动报名，负责签到的志愿者突然请假。你会先做什么？",
      "blocks": [
        {
          "type": "discDimensions",
          "items": [
            {
              "axis": "D",
              "name": "推进处理",
              "question": "报名时间要改吗？",
              "text": "D 较高时，你可能先定下周五照常开放，今天找好替补。D 较低时，你可能先听完各组的安排，再决定是否改期。",
              "prompt": "如果没人拍板，你通常会等多久才提出决定？",
              "href": "/zh/tests/explore/disc/results/single-d"
            },
            {
              "axis": "I",
              "name": "表达带动",
              "question": "怎样让大家说出替代方案？",
              "text": "I 较高时，你可能先在群里抛出一个想法，邀请大家补充。I 较低时，你可能先听几个人的意见，想清楚后再单独回复。",
              "prompt": "当群里没人回应，你会怎样接下一句？",
              "href": "/zh/tests/explore/disc/results/single-i"
            },
            {
              "axis": "S",
              "name": "稳定支持",
              "question": "谁能接下空出来的班？",
              "text": "S 较高时，你可能先问搭档哪段时间方便，再陪他走一遍流程。S 较低时，你可能直接重排班次，让各自接手的人自行安排。",
              "prompt": "换班以后，你还会在什么时候联系接班的人？",
              "href": "/zh/tests/explore/disc/results/single-s"
            },
            {
              "axis": "C",
              "name": "规范核对",
              "question": "新名单可以发了吗？",
              "text": "C 较高时，你可能把排班表和报名页逐项比对。C 较低时，你可能先发出已确认的部分，等名单齐了再集中核对。",
              "prompt": "如果只能再查一项，你会查哪一项？",
              "href": "/zh/tests/explore/disc/results/single-c"
            }
          ],
          "examples": [
            {
              "question": "为什么提了方案，还要追问一句？",
              "text": "这位答题者既常提出下一步，也常邀请别人回应。比如先说“周五照常开放”，再问“哪个时段还缺人？”",
              "prompt": "上一次你提出建议后，谁的回应改变了安排？"
            },
            {
              "question": "为什么换了人，还要一起过一遍流程？",
              "text": "这位答题者既常照顾同伴的节奏，也常核实细节。和替补一起试一次签到，既能帮他熟悉操作，也能发现名单漏项。",
              "prompt": "上次交接时，你确认了哪些信息，又给对方留了多少时间？"
            }
          ],
          "summary": "5 种情境，20 组行为对照",
          "hint": "从启动任务到交付复核，看看同一维度在不同场合怎样表现。",
          "description": "每组举出同一维度得分较高和较低时可能出现的做法。报告只给出四个维度的分数，五种情境不单独计分。",
          "legacy": "四个维度标题链接到旧版 24 题指南。阅读 60 题版报告时，请按四项独立分数和分差解读。",
          "contexts": [
            {
              "title": "启动任务",
              "pairs": [
                [
                  "先提议今天就试一个方案。",
                  "等大家商量好再开始。"
                ],
                [
                  "主动招呼新成员聊聊想法。",
                  "先看完资料再参与讨论。"
                ],
                [
                  "先问搭档习惯怎样配合。",
                  "先各自开工，有需要再协调。"
                ],
                [
                  "对照原始要求列出交付清单。",
                  "凭上次经验先做一版。"
                ]
              ]
            },
            {
              "title": "表达意见",
              "pairs": [
                [
                  "意见相左时直接说出自己的选择。",
                  "先让各方把理由讲完。"
                ],
                [
                  "举个亲身经历，邀请大家回应。",
                  "把意见整理成文字发给负责人。"
                ],
                [
                  "对方说到一半停下时，等他继续。",
                  "趁停顿把话题带到下一项。"
                ],
                [
                  "发现用词含糊时请对方举例。",
                  "先按自己的理解往下谈。"
                ]
              ]
            },
            {
              "title": "持续合作",
              "pairs": [
                [
                  "分工迟迟未定时提出具体人选。",
                  "等伙伴认领各自的任务。"
                ],
                [
                  "把同伴做得好的地方说给大家听。",
                  "私下向对方表示认可。"
                ],
                [
                  "约好每周固定时间跟进。",
                  "遇到具体问题再联系。"
                ],
                [
                  "把每次分工的变化记下来。",
                  "沿用口头约定继续做。"
                ]
              ]
            },
            {
              "title": "应对变化",
              "pairs": [
                [
                  "原计划行不通时当场选一条新路。",
                  "等备选方案更清楚再决定。"
                ],
                [
                  "召集大家一起想替代办法。",
                  "先自己试过再分享结果。"
                ],
                [
                  "改流程时留出一段适应期。",
                  "当天就切换到新流程。"
                ],
                [
                  "听说规则有变时查阅最新说明。",
                  "先按同事转述的内容调整。"
                ]
              ]
            },
            {
              "title": "交付复核",
              "pairs": [
                [
                  "收到多条反馈时先定修改顺序。",
                  "等其他人排好优先级再动手。"
                ],
                [
                  "演示修改后的效果并征求反馈。",
                  "提交修改记录，等对方来问。"
                ],
                [
                  "交付后约好再一起看使用情况。",
                  "交付后把后续工作交给接手人。"
                ],
                [
                  "重试上次出错的步骤。",
                  "改完后直接交付。"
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
      "label": "四个分数和 15 种组合有什么关系？",
      "title": "DISC 测试依据什么模型？",
      "lead": "DISC 用四个维度描述合作中的行为。费马版分别记录你多常推动决定、带动讨论、支持同伴和核对细节。报告保留四项分数，再把得分接近的几项放在一起解释。",
      "blocks": [
        {
          "type": "funnel",
          "items": [
            {
              "title": "为什么主动拿主意的人，也会反复核对？",
              "text": "临时换了活动场地，你当场定下新地址，又打开地图核对入口。前一个动作让大家知道去哪儿，后一个动作避免有人走错门。两件事可以接连发生，所以问卷把推进处理（D）和规范核对（C）分开问。"
            },
            {
              "title": "四项分数不用凑成 100 分",
              "text": "如果你经常主动做决定，也习惯逐项核实，D 和 C 都可以得高分。假如 D 得 83.3 分、C 得 78.3 分，其余两项更低且都离最高分超过 6.25 分，报告就会同时解读 D 和 C。"
            },
            {
              "title": "60 道题怎么得到 15 种组合？",
              "text": "每个维度各有 15 道题，统一计分方向后，分别换算到 0–100 分。先找出最高分，再把与它相差不超过 6.25 分的维度一并列入。四个维度里至少选出一个，按入选数量分，就有 4 种单项、6 种双项、4 种三项和 1 种四项组合。"
            }
          ],
          "sources": [
            {
              "title": "DISC 行为框架",
              "text": "四个字母提供了讨论行为的共同语言。不同问卷可以采用不同的题目、答法和报告形式。其他版本的研究结果不能直接证明这份问卷的效度。"
            },
            {
              "title": "费马独立编制的 60 题版",
              "text": "每项有 11 道正向题和 4 道反向题。6.25 分是费马选择解读内容的界线，不能用它判断两项差异是否有统计显著性。"
            }
          ]
        },
        {
          "type": "note",
          "title": "同样是 D / I，行为频率也一样吗？",
          "text": "假设两个人的 S 和 C 都是 35 分。一个人的 D 和 I 是 85 和 80 分，另一个人是 55 和 50 分。两份答卷的前两项都相差 5 分，都会读到 D / I。只看字母，就会漏掉两人在推进和表达上各相差的 30 分。"
        }
      ]
    },
    {
      id: "disc-examples",
      variant: "comparisonCards",
      label: "最高分一样，为什么解读不同？",
      title: "DISC 测试结果怎么看？",
      lead: "最高项告诉你，这次自评里哪类行为最常出现。再把其余三项分别和最高项比较，就能看出哪些做法也经常出现。最后，找一次真实的合作经历，看看当时你先做了什么。",
      blocks: [
        {
          type: "profileCases",
          items: [
            {
              sample: "single-d",
              title: "D · 先敲定下一步",
              text: "D 比第二项高 20 分。回想最近一次拍板，你给谁留了调整的机会？"
            },
            {
              sample: "tied-d-i",
              title: "D / I · 提议并邀请回应",
              text: "D 比 I 高 5 分。你提出方案后，哪条反馈改变了最后的决定？"
            },
            {
              sample: "tied-d-i-s-c",
              title: "四项接近 · 看场合",
              text: "首尾相差 5 分，区分度较低。试着分别回忆熟悉的合作和突然接到的急件。"
            }
          ]
        },
        {
          type: "note",
          title: "按组合查阅旧版指南",
          text: "以下链接保留 24 题版的同次数解读。新版近分组合里仍可能有一个方向分数较高。"
        },
        {
          type: "links",
          items: [
            {
              label: "D / I",
              href: "/zh/tests/explore/disc/results/tied-d-i"
            },
            {
              label: "D / S",
              href: "/zh/tests/explore/disc/results/tied-d-s"
            },
            {
              label: "D / C",
              href: "/zh/tests/explore/disc/results/tied-d-c"
            },
            {
              label: "I / S",
              href: "/zh/tests/explore/disc/results/tied-i-s"
            },
            {
              label: "I / C",
              href: "/zh/tests/explore/disc/results/tied-i-c"
            },
            {
              label: "S / C",
              href: "/zh/tests/explore/disc/results/tied-s-c"
            },
            {
              label: "D / I / S",
              href: "/zh/tests/explore/disc/results/tied-d-i-s"
            },
            {
              label: "D / I / C",
              href: "/zh/tests/explore/disc/results/tied-d-i-c"
            },
            {
              label: "D / S / C",
              href: "/zh/tests/explore/disc/results/tied-d-s-c"
            },
            {
              label: "I / S / C",
              href: "/zh/tests/explore/disc/results/tied-i-s-c"
            },
            {
              label: "D / I / S / C",
              href: "/zh/tests/explore/disc/results/tied-d-i-s-c"
            }
          ]
        }
      ]
    },
    {
      id: "disc-stories",
      variant: "showcaseGrid",
      "label": "一次表现能代表平时的风格吗？",
      "title": "从八段历史记录中，怎样理解 DISC 行为风格？",
      "lead": "制宪会议上，富兰克林建议代表签署共同文本，宣读讲稿的却是威尔逊。回想一次团队讨论，提出下一步行动和当众表达意见的，是同一个人吗？",
      "blocks": [
        {
          "type": "portraits",
          "items": [
            {
              "personId": "benjamin-franklin",
              "evidenceId": "e1",
              "displayName": "富兰克林",
              "interest": "保留异议，提出建议",
              "activity": "富兰克林在讲稿里写下疑虑，仍建议代表签署共同文本。威尔逊代他宣读。",
              "prompt": "有些细节还没谈拢时，你会先提议做哪一步？"
            },
            {
              "personId": "florence-nightingale",
              "evidenceId": "e1",
              "displayName": "南丁格尔",
              "interest": "让差异看得见",
              "activity": "南丁格尔用不同颜色标出死因，把连续两年的记录画成两幅图。",
              "prompt": "想让同伴注意到变化，你会先讲结论，还是把两组数据摆在一起？"
            },
            {
              "personId": "ada-lovelace",
              "evidenceId": "e2",
              "displayName": "洛夫莱斯",
              "interest": "通过书信讨论问题",
              "activity": "洛夫莱斯与德摩根通信学习数学，留下了从几何到微积分的学习记录。",
              "prompt": "请别人帮忙时，你会怎样说明自己卡在了哪一步？"
            },
            {
              "personId": "marie-curie",
              "evidenceId": "e1",
              "displayName": "居里夫人",
              "interest": "追查异常读数",
              "activity": "矿石的放射性超出预期。居里夫妇逐步处理矿料，分别测量各部分。",
              "prompt": "结果和预期不符时，你会先回头核对哪一项？"
            },
            {
              "personId": "leonardo-da-vinci",
              "evidenceId": "e2",
              "displayName": "达·芬奇",
              "interest": "辨认未完成的部分",
              "activity": "达·芬奇离开佛罗伦萨时，受托绘制的祭坛画尚未完成。后来利皮为同一祭坛作画。",
              "prompt": "临时离开一个项目，你会怎样让接手的人知道还差什么？"
            },
            {
              "personId": "charles-darwin",
              "evidenceId": "e2",
              "displayName": "达尔文",
              "interest": "并列呈现两份研究",
              "activity": "达尔文和华莱士各自形成的研究材料，由莱尔和胡克安排在同一场会议上宣读。",
              "prompt": "两个人独立想到了相近的办法，你会怎样向团队介绍各自的贡献？"
            },
            {
              "personId": "cai-lun",
              "evidenceId": "e1",
              "displayName": "蔡伦",
              "interest": "把成果交给别人看",
              "activity": "《后汉书》记载，蔡伦用树皮、麻头、旧布和鱼网制纸，随后把成果呈报朝廷。",
              "prompt": "试出新办法后，你会先展示成品，还是先讲制作过程？"
            },
            {
              "personId": "james-watt",
              "evidenceId": "e1",
              "displayName": "瓦特",
              "interest": "拆开冲突的要求",
              "activity": "瓦特用独立的冷凝器让蒸汽冷凝，同时让汽缸保持高温。",
              "prompt": "两个要求难以同时满足时，你会先排优先级，还是试着分开处理？"
            }
          ]
        },
        {
          "type": "cards",
          "title": "怎样把记录里的动作和自己的 DISC 结果对照？",
          "columns": 3,
          "items": [
            {
              "title": "写下动作",
              "text": "上次讨论卡住时，你说了哪句话？例如“先试一天，明早再看结果”。"
            },
            {
              "title": "找一次例外",
              "text": "另一次讨论里，你有没有等同伴先说完，再提出自己的办法？"
            },
            {
              "title": "比较条件",
              "text": "两次的期限、分工和决定权有什么不同？再想想哪种做法在最近三个月更常出现。"
            }
          ]
        }
      ]
    },
    {
      id: "questionnaire-method",
      variant: "scoring",
      "label": "原始分怎样换成 0–100 分？",
      "title": "DISC 报告里的分数是怎么算出来的？",
      "lead": "答完 60 道题后，系统分别计算 D、I、S、C 四项分数。每项有 15 道题，其中 11 道正向计分，4 道反向计分。",
      "blocks": [
        {
          "type": "transformScore",
          "steps": [
            {
              "label": "先统一计分方向",
              "text": "五档频率从 1 到 5。正向题保留原值，反向题用 6 减去所选数值。同样选“很少”（2），正向题计 2 分，反向题计 4 分。作答时只需按题目原意选择。"
            },
            {
              "label": "把同一维度的 15 题相加",
              "text": "统一方向后，每题最低 1 分，最高 5 分。这份答卷里，D 有 10 题计 4 分、5 题计 5 分，合计 65 分。"
            },
            {
              "label": "把原始分换到 0–100 刻度",
              "text": "15 题最低合计 15 分，最高 75 分。先减去起点 15，再除以跨度 60，最后乘以 100。D 的原始分 65 换算后约为 83.3 分。"
            }
          ],
          "result": "10 × 4 + 5 × 5 = 65"
        }
      ]
    },
    {
      id: "disc-context",
      variant: "stageComparison",
      "label": "换了岗位，复测结果还会一样吗？",
      "title": "DISC 行为风格会随工作情境变化吗？",
      "lead": "筹备一场活动时，你可能先定时间、分人手。到了验收环节，你又会逐条比对名单和报名表。回想最近三个月，哪类任务占的时间更多？这会影响你回答频率题时想起哪些事。",
      "blocks": [
        {
          "type": "contextComparison",
          "items": [
            {
              "sample": "single-d",
              "title": "筹备分工",
              "text": "安排时间与分工"
            },
            {
              "sample": "single-c",
              "title": "交付验收",
              "text": "核对名单与版本"
            }
          ]
        },
        {
          "type": "links",
          "items": [
            {
              "href": "/zh/articles/disc-behavior-under-work-pressure",
              "label": "压力下的行为变化"
            }
          ]
        },
        {
          "type": "cards",
          "columns": 2,
          "items": [
            {
              "title": "先核对题本和单位",
              "text": "旧版 24 题记录二选一的选择次数，新版 60 题分别给出四项频率分。两种读数不能直接相减。"
            },
            {
              "title": "再核对行动机会",
              "text": "上个月主持六次例会，这个月只旁听一次。与其只数发言次数，可以比较两次都由你主持的会议，看你什么时候主动提了方案。"
            }
          ]
        }
      ]
    },
    {
      id: "disc-cooperation",
      variant: "toolsCompare",
      label: "沟通练习",
      title: "怎样把 DISC 用在团队沟通中？",
      lead: "比如，你在 D（推进处理）上得分较高，习惯一开会就提方案。下次提完建议，留一分钟问同事还有什么顾虑。会后看看，哪条反馈真的改变了方案？",
      blocks: [
        {
          type: "table",
          title: "六种测评的题量、关注点和使用场景",
          columns: [
            "测评与题量",
            "想弄清的问题",
            "解读重点",
            "适合用来做什么"
          ],
          rows: [
            [
              "DISC · 60 题",
              "我在合作时常怎么做？",
              "四种行为的自评频率",
              "调整下次会议的提问和分工"
            ],
            [
              "大五人格 · 90 题",
              "我在不同场合有哪些一贯倾向？",
              "五项连续特质及其侧面",
              "比较工作和生活中的计划习惯"
            ],
            [
              "MBTI · 93 / 144 题",
              "我习惯怎样获取信息、做决定？",
              "四组偏好及类型描述",
              "讨论先看细节还是先听全貌"
            ],
            [
              "九型人格 · 105 题",
              "我为什么反复在意同一件事？",
              "可能的动机与候选类型",
              "回想自己坚持检查的原因"
            ],
            [
              "霍兰德 · 60 题",
              "哪些工作活动吸引我？",
              "六类职业兴趣",
              "挑选想尝试的项目任务"
            ],
            [
              "职业规划 · 94 题",
              "哪些方向值得进一步了解？",
              "兴趣与现实条件的匹配",
              "列出备选方向和待核实条件"
            ]
          ]
        },
        {
          type: "links",
          items: [
            {
              href: "/zh/articles/disc-d-vs-c-project-decision",
              label: "D 与 C 如何定交付条件"
            },
            {
              href: "/zh/articles/disc-i-and-s-meeting-follow-through",
              label: "I 与 S 如何跟进会议"
            },
            {
              href: "/zh/articles/disc-delegation-brief-for-managers",
              label: "写清授权范围"
            }
          ]
        }
      ]
    },
    {
      id: "disc-steps",
      variant: "steps",
      "label": "从作答到四维行为报告",
      "title": "怎样完成 60 题 DISC 测试？",
      "lead": "预留约 5–8 分钟，回想近三个月和别人一起完成任务的经历。60 道题每次显示一题，选好后自动进入下一题。无需注册，提交后可免费查看 D、I、S、C 四项分数和基础解读。",
      "blocks": [
        {
          "type": "cards",
          "columns": 3,
          "items": [
            {
              "title": "按实际频率选一档",
              "text": "每题从「几乎从不」到「几乎总是」共五档。工作和生活中的做法不一样时，选一个你常遇到的合作场景，整份问卷都按这个场景回答。",
              "fields": [
                {
                  "label": "试答第 1 题",
                  "text": "「新任务还没人接手时，我会提出先做哪一步。」想想最近几次分工。即使上周你主动提了一次，平时多半等别人先开口，也可以选「很少」。"
                }
              ]
            },
            {
              "title": "检查回答，提交计分",
              "text": "想改答案，可以点「上一题」。答完第 60 题后，在「检查回答」里点题号修改，确认后再提交。系统会先统一正向题和反向题的计分方向，再把每个维度的 15 题换算为 0–100 分。",
              "link": {
                "href": "#questionnaire-method",
                "label": "查看完整计分规则"
              }
            },
            {
              "title": "先看最高项，再看分差",
              "text": "找出最常用的做法，再看哪些分数与它接近。回想最近一次讨论，你提出方案后，有没有邀请同事补充意见？想看更多合作场景和沟通练习，可按次选购深度报告。",
              "fields": [
                {
                  "label": "报告示例",
                  "text": "公开样张中，D 得 83.3 分，I 得 78.3 分。两项只差 5 分，报告会把推进处理和表达带动放在一起解读。"
                }
              ]
            }
          ],
          "variant": "steps"
        },
        {
          "type": "start",
          "reassurance": "约 5–8 分钟 · 免注册 · 免费查看四维分数"
        }
      ],
      tone: "dark"
    },
    {
      id: "questionnaire-reading-scope",
      variant: "evidenceBoundary",
      label: "分差与解读边界",
      title: "DISC 分数相差几分，报告会一起解读？",
      lead: "费马 DISC 测试把与最高分相差不超过 6.25 分的维度放在一起解读。比如 D 得 80 分，I 得 75 分，两项相差 5 分，报告会同时解读 D 和 I。D 仍然是最高项。",
      blocks: [
        {
          type: "stepRuler",
          title: "与最高项的分差 · 局部刻度 0–10 分",
          inside: "同组 · 差 0–3 个原始分",
          outside: "组外 · 差 4 个原始分以上",
          caption: "圆点表示一起解读，方点表示超出范围。原始分差从 3 增到 4，换算后的分差就从 5 增到约 6.67，跨过了金色虚线。"
        },
        {
          type: "note",
          title: "换了组合，行为就变了吗？",
          text: "一题的回答移动一档，就可能让 I 跨过界线。6.25 分决定报告选用哪段解读，不能说明差异超出了测量误差，也不能据此认定行为发生了明显变化。"
        },
        {
          type: "note",
          title: "80 分代表超过八成人吗？",
          text: "这里的 80 分表示这份答卷在量尺上的位置。费马 DISC60 没有可用于人群排名的公开代表性常模，也不能根据分数高低判断谁更适合带团队。"
        },
      ]
    },
    {
      id: "disc-evidence",
      variant: "actionPlan",
      label: "研究与实践",
      "title": "在线 DISC 测试准吗？能预测工作表现吗？",
      "lead": "这份测试能帮你梳理近三个月在团队里常用的做法。至于你能否按期交付、带好团队，单凭四项自评分数无法判断。费马 DISC60 目前没有可公开报告的代表性人群常模、信度系数或工作绩效预测数据。",
      "blocks": [
        {
          "type": "evidenceScope",
          "items": [
            {
              "title": "两种题型的分数能互换吗？",
              "sample": "103 名大学生",
              "contrast": "同一批学生完成两个版本的 DISCUS",
              "finding": "自比式让人比较自己的不同倾向，常模式让人分别评价各项。研究发现，两种版本的结果并不等价。",
              "limit": "如果你做过旧版成对选择题，请把当时的选择次数和这次的频率分开看。两者相减，算不出你进步了多少。",
              "source": {
                "href": "https://doi.org/10.1111/1467-9450.00253",
                "label": "Martinussen 等（2001）"
              }
            },
            {
              "title": "换个方向问，回答就更准吗？",
              "sample": "700 名受访者",
              "contrast": "MFI-20 疲劳问卷中的两类题目",
              "finding": "研究者比较了同向和混合措辞的题组，未发现反向措辞能防止作答偏差。",
              "limit": "读到「计划突然改变时，我会等别人指明下一步」，就按自己等别人指示的频率回答。计分方向由系统处理。",
              "source": {
                "href": "https://doi.org/10.1371/journal.pone.0068967",
                "label": "van Sonderen 等（2013）"
              }
            }
          ]
        },
        {
          "type": "note",
          "title": "想判断交接是否清楚，可以看什么？",
          "text": "假如你常常先提方案，团队却总在会后追问“到底谁来做”，试着在散会前补全下面四项。第二天请接手的人复述，看看双方记住的内容是否一致。"
        },
        {
          type: "readingList",
          title: "旧版指南引用资料",
          references: [
            {
              href: "https://www.everythingdisc.com/EverythingDiSC/media/SiteFiles/Assets/History/Everything-DiSC-Research-Report.pdf",
              label: "Wiley · Everything DiSC 产品研究报告"
            },
            {
              href: "https://doi.org/10.1111/1467-9450.00253",
              label: "Martinussen 等 · DISCUS 两种题型的比较"
            },
            {
              href: "https://inskru.com/idea/-Mo92H9lGEhATD1OwjvT/",
              label: "Inskru · 四种动物命名的课堂活动"
            }
          ]
        }
      ]
    },
    {
      id: "disc-questions",
      variant: "faq",
      label: "开测前还想知道什么？",
      title: "DISC 测试常见问题",
      lead: "从免费结果包含哪些内容，到换岗后要不要重测，这里回答八个常见问题。",
      blocks: []
    }
  ],
  faq: [
    {
      question: "DISC 性格测试免费吗？能看哪些结果？",
      answer: "费马 DISC 测试关注过去三个月你在合作中常用的行为方式。可以免费作答，无需注册或填写邮箱。提交 60 题后，你能看到 D、I、S、C 四项分数、行为风格组合和基础解读。想进一步了解具体合作场景和沟通练习，可以按次选购深度报告。",
    },
    {
      question: "DISC 测试要多久？中途能继续吗？",
      answer: "费马 DISC 共 60 题，通常需要 5–8 分钟。浏览器允许保存时，未提交的答案从上次保存起在当前标签页保留最多 24 小时。刷新后通常可以续答，关闭标签页、切换账号或更换设备后可能无法恢复。",
    },
    {
      question: "DISC 得 75 分，意味着超过了 75% 的人吗？",
      answer: "不能这样理解。费马 DISC 的 75 分表示该维度的 15 道题统一计分方向后，平均每题得 4 分。四个维度各自换算到 0–100 分，总和可以超过 100。仅凭这份报告，无法判断你在人群中排第几。",
    },
    {
      question: "报告里同时出现 D 和 I，哪一项更高？",
      answer: "D / I 表示报告把推进处理和表达带动放在一起解读，两项可以有高低。费马会把与最高项相差不超过 6.25 分的维度一起列出。例如 D 得 80 分、I 得 75 分，D 仍然较高。只有原始总分相同才算并列。",
    },
    {
      question: "四项分数很接近，说明我什么都擅长吗？",
      answer: "四项接近，只能说明你在这次自评中给四类行为的频率打了相近的分数。看看四项是都高、都低，还是都在中间，再回想一次没人分工的会议。你先提方案、征求意见，还是主动接手？这些细节更能说明你当时的做法。",
    },
    {
      question: "可以用 DISC 分数决定录用谁吗？",
      answer: "不建议用 DISC 分数设定录用门槛。比如，D 分数高说明一个人自评较常推动决定，无法据此判断他能否带好团队。要了解带队能力，可以请候选人讲一次项目延期时怎样分工，再结合工作样本和实际结果评估。",
    },
    {
      question: "费马 DISC 和 Everything DiSC® 是同一套题吗？",
      answer: "费马 DISC 和 Everything DiSC® 是两款不同的产品。费马采用自主设计的 60 道行为频率题，有自己的计分规则和报告。即使两份报告都出现 D、I、S、C，也不能直接换算分数。若培训指定了版本，请先向组织方确认。",
    },
    {
      question: "换了岗位，多久后再做 DISC 测试合适？",
      answer: "换岗后，职责和合作对象变了，DISC 分数也可能变化。费马没有规定固定的复测周期。若想了解新岗位上的习惯，可以等积累了约三个月的新经历再测。比较两次报告时，先确认题本相同，再看哪些具体任务变了。",
    },
  ],
  closing: {
    title: "从一次真实合作开始",
    subtitle: "回想过去三个月的合作经历，用约 5–8 分钟回答 60 道题。完成后免费查看四项分数、行为风格组合和基础解读。",
    trustBadges: [
      "无需注册",
      "基础结果免费",
      "预计 5–8 分钟"
    ]
  }
};
