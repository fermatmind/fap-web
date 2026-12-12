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
    eyebrow: "行为频率自评 · 60 题",
    title: "DISC 行为风格免费测试",
    subtitle: "团队卡住时，你通常先做什么？",
    subtitlePlacement: "outside",
    intro: "回想近三个月一起做事的经历。你会敲定下一步、请大家说说想法、协调进度，还是先核对条件？看看哪些做法经常一起出现。",
    secondaryCta: {
      href: "/zh/reports/samples/disc?version=2",
      label: "查看完整报告样张"
    },
    trustBadges: [
      "无需注册",
      "基础结果免费",
      "预计 5–8 分钟"
    ]
  },
  start: "开始 DISC 测试",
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
      label: "免费结果",
      title: "交卷后能看到什么？",
      lead: "完成 60 题后，免费查看四项行为频率分数和基础解读。点开样张，看看怎样从一组接近的分数找出一个值得复盘的场景。",
      blocks: [
        {
          type: "profilePreview",
          title: "模拟报告 · D 和 I",
          checklist: [
            "每项按 0–100 分单独计分。四项可以同时偏高，也可以同时偏低。",
            "先看最高项，再看差距。回想上次提议时，你留了多少时间听别人回应？",
            "需要更多场景、沟通练习和 PDF 时，可按次选购深度报告。"
          ],
          caption: "D 得 83.3 分，I 得 78.3 分。相差 5 分，两项一起解读，D 仍然较高。"
        }
      ]
    },
    {
      id: "questionnaire-purpose",
      variant: "structure",
      label: "测量范围",
      title: "DISC 测试在问什么？",
      lead: "费马用四个方向描述你自报的行为频率。每道题只问一种做法，从“几乎从不”到“几乎总是”选一档。五类情境都涉及四个方向。",
      blocks: [
        {
          type: "modules",
          label: "60 题 · 每个方向在每类情境中各有 3 题",
          items: [
            {
              title: "D · 推进处理",
              text: "面对任务，如何让决定变成行动？",
              count: 15,
              countLabel: "15 题"
            },
            {
              title: "I · 表达带动",
              text: "交流意见时，如何让想法被听见？",
              count: 15,
              countLabel: "15 题"
            },
            {
              title: "S · 稳定支持",
              text: "合作中，如何维持大家能跟上的节奏？",
              count: 15,
              countLabel: "15 题"
            },
            {
              title: "C · 规范核对",
              text: "交付前，如何确认要求已满足？",
              count: 15,
              countLabel: "15 题"
            }
          ]
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              title: "从最近的经历回答",
              text: "启动任务、表达意见、持续合作、应对变化、交付复核，哪种场景最容易想起具体例子？"
            },
            {
              title: "把结论留在行为层面",
              text: "本次自评不能用于临床诊断、招聘筛选或能力排名。",
              link: {
                href: "#questionnaire-method",
                label: "查看计分步骤"
              }
            }
          ]
        }
      ]
    },
    {
      id: "disc-directions",
      variant: "dimensionSpectrum",
      label: "四个方向",
      title: "同一场会议，D、I、S、C 各看什么？",
      lead: "假设活动原定周五开放报名，临时少了一名志愿者。下面四句话可以出自同一个人。你最近说过哪一句，又漏问了哪一句？",
      blocks: [
        {
          type: "cards",
          columns: 4,
          items: [
            {
              title: "今天先定哪一件事？",
              text: "先定开放时间。再确认谁有权调整报名人数。",
              badge: "D · 推进",
              link: {
                href: "/zh/tests/explore/disc/results/single-d",
                label: "D 方向指南"
              }
            },
            {
              title: "还有什么办法？",
              text: "说出一个备选方案，请还没发言的人补充。",
              badge: "I · 表达",
              link: {
                href: "/zh/tests/explore/disc/results/single-i",
                label: "I 方向指南"
              }
            },
            {
              title: "谁能接上这个班？",
              text: "问清可用时段，留出交接的时间。",
              badge: "S · 支持",
              link: {
                href: "/zh/tests/explore/disc/results/single-s",
                label: "S 方向指南"
              }
            },
            {
              title: "名单怎么核对？",
              text: "先试填一次，确认名额和通知内容一致。",
              badge: "C · 核对",
              link: {
                href: "/zh/tests/explore/disc/results/single-c",
                label: "C 方向指南"
              }
            }
          ]
        },
        {
          type: "note",
          title: "阅读旧版指南",
          text: "四篇单项指南和下方组合指南保留旧版 24 题的选择次数示例。新版请按 60 题的独立分数和分差阅读。"
        }
      ]
    },
    {
      id: "disc-framework",
      variant: "framework",
      label: "测量架构",
      title: "60 题如何形成 15 种解读组合？",
      lead: "先保留各项分数，再用与最高项的差距选择阅读材料。同一组合里的两个人，分数和具体做法仍可能相差很大。",
      blocks: [
        {
          type: "funnel",
          items: [
            {
              title: "60 个行为项目",
              text: "过去三个月，各按五档频率自评。"
            },
            {
              title: "4 个独立读数",
              text: "每项 15 题，分别换算为 0–100 分。"
            },
            {
              title: "15 种组合",
              text: "4 个单项、6 对、4 组三项、1 组四项。"
            }
          ],
          sources: [
            {
              title: "框架的用途",
              text: "DISC 提供描述行为的用语。你可以用它讨论如何安排工作或表达意见。"
            },
            {
              title: "费马的实现",
              text: "题目与组合规则由费马自研。Everything DiSC® 是另一款产品，相关研究不能证明本版效度。"
            }
          ]
        }
      ]
    },
    {
      id: "disc-examples",
      variant: "comparisonCards",
      label: "模拟答卷 · 0–100 分",
      title: "最高项、近分和低分化怎么看？",
      lead: "三份模拟答卷都使用同一把尺。每个方向都与最高项比，不能因为相邻两项都接近，就把后面的方向一路算进去。",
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
      label: "档案中的行动",
      title: "只凭一件事，能看出人的风格吗？",
      lead: "点开肖像，核对当时的记录。一次活动只说明人在那个场景做了什么，无法替当事人填写量表或判定其类型。",
      blocks: [
        {
          type: "portraits",
          items: [
            {
              personId: "benjamin-franklin",
              evidenceId: "e1",
              interest: "表明保留意见",
              activity: "1787 年，富兰克林在讲话中提出疑虑，也建议代表们签署共同文本。"
            },
            {
              personId: "florence-nightingale",
              evidenceId: "e1",
              interest: "把比较画出来",
              activity: "南丁格尔用两幅图区分不同死因，让读者比对连续两年的记录。"
            },
            {
              personId: "ada-lovelace",
              evidenceId: "e2",
              interest: "通过通信学习",
              activity: "洛夫莱斯与德摩根以书信讨论数学，从几何延伸到微积分。"
            },
            {
              personId: "marie-curie",
              evidenceId: "e1",
              interest: "追查异常读数",
              activity: "矿石放射性超出预期，居里夫妇分步处理矿料，测量各部分。"
            },
            {
              personId: "leonardo-da-vinci",
              evidenceId: "e2",
              interest: "交接未完成的委托",
              activity: "达·芬奇离开佛罗伦萨时，受托绘制的祭坛画仍未完成。后来利皮为同一祭坛作画。"
            },
            {
              personId: "charles-darwin",
              evidenceId: "e2",
              interest: "并列呈现成果",
              activity: "1858 年，达尔文和华莱士各自形成的研究材料在同一场会议上宣读。"
            },
            {
              personId: "cai-lun",
              evidenceId: "e1",
              interest: "呈报试制成果",
              activity: "《后汉书》记载，蔡伦用树皮、麻头、旧布、鱼网制纸，再把成果呈报朝廷。"
            },
            {
              personId: "james-watt",
              evidenceId: "e1",
              interest: "分开冲突条件",
              activity: "瓦特把冷凝移到独立装置，让蒸汽可以冷凝，同时保留汽缸的热量。"
            }
          ]
        },
        {
          type: "note",
          title: "换成自己的例子",
          text: "写下你上次开会的一句原话，再写大家听完后做了什么。能从会议记录里找到这两件事吗？"
        }
      ]
    },
    {
      id: "questionnaire-method",
      variant: "scoring",
      label: "透明计分",
      title: "如何把 15 道题换算成一个分数？",
      lead: "每个方向有 11 道正向题和 4 道反向题。先统一计分方向，再加总。以下用样张中 D 的 65 个原始分演算。",
      blocks: [
        {
          type: "transformScore",
          steps: [
            {
              label: "01 · 反向计分",
              text: "正向保留 1–5 分。反向用 6 减去选择值，选 2 计 4 分。"
            },
            {
              label: "02 · 分项加总",
              text: "同一方向的 15 题相加，最低 15 分，最高 75 分。"
            },
            {
              label: "03 · 换算量尺",
              text: "用总分减 15，再除以 60 乘 100。保留一位小数显示。"
            }
          ],
          result: "D = (65 − 15) ÷ 60 × 100 ≈ 83.3"
        },
        {
          type: "note",
          title: "先检查漏答",
          text: "60 题答齐再计算。若多次连续选择同一档，可回看题意是否发生变化。"
        }
      ]
    },
    {
      id: "disc-context",
      variant: "stageComparison",
      label: "情境比较",
      title: "换了任务，行为频率会变吗？",
      lead: "对照两份模拟答卷。想象你分别负责活动筹备和最后验收，哪些动作有机会反复出现？这两张图只演示读法，没有追踪真实个人。",
      blocks: [
        {
          type: "contextComparison",
          items: [
            {
              sample: "single-d",
              title: "筹备时 · 决定分工",
              text: "D 为 83.3 分。档期接近时，你是否常主动定下负责人？"
            },
            {
              sample: "single-c",
              title: "验收时 · 核对细节",
              text: "C 为 83.3 分。交付前，你有多少机会核对版本和名单？"
            }
          ]
        },
        {
          type: "links",
          items: [
            {
              href: "/zh/articles/disc-behavior-under-work-pressure",
              label: "压力下的行为变化"
            }
          ]
        }
      ]
    },
    {
      id: "disc-cooperation",
      variant: "toolsCompare",
      label: "沟通练习",
      title: "怎样把分数带回一次实际合作？",
      lead: "拿出一件还没推进的事，问对方最需要哪条信息。即使方向接近，也不必假设彼此想要同一种沟通方式。",
      blocks: [
        {
          type: "table",
          title: "报名公告发出前的三次核对",
          columns: [
            "卡点",
            "可以这样问",
            "留下什么"
          ],
          rows: [
            [
              "等决定",
              "最晚几点决定是否开放？",
              "拍板人和时间"
            ],
            [
              "缺反馈",
              "哪项安排你还没机会说意见？",
              "一条修改建议"
            ],
            [
              "怕漏项",
              "谁能接班核对最后一版名单？",
              "交接时间和版本号"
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
      label: "正式作答",
      title: "怎样在约 5–8 分钟内完成？",
      lead: "时间为估计值。全卷 10 组，每组 6 题。按照最近三个月实际做过的事作答，留点时间复查不确定的选项。",
      blocks: [
        {
          type: "cards",
          columns: 3,
          items: [
            {
              title: "选定参照",
              text: "先回想一起做事的对象和任务。"
            },
            {
              title: "按频率回答",
              text: "每题选一档。可返回修改，按提示补齐漏答。"
            },
            {
              title: "查看结果",
              text: "交卷后免费查看四项分数，挑一个场景试用。"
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
      label: "分差标尺",
      title: "相差几分会一起解读？",
      lead: "费马将距离最高项不超过 6.25 分的方向一起解读。只有原始总分相同才叫同分。分类使用原始整数，页面显示的小数只供阅读。",
      blocks: [
        {
          type: "stepRuler",
          title: "与最高项的分差 · 局部刻度 0–10 分",
          inside: "同组 · 差 0–3 个原始分",
          outside: "组外 · 差 4 个原始分以上",
          caption: "1 个原始分约为 1.6667 分。差 3 个是 5 分，差 4 个约为 6.67 分，越过了 6.25 分界线。图中数字取到小数点后两位。"
        },
        {
          type: "note",
          title: "小变化也可能换组",
          text: "6.25 分用于选择解读内容，不代表统计显著性或测量误差。靠近边界时，优先查看实际分数和具体行为。"
        }
      ]
    },
    {
      id: "disc-evidence",
      variant: "actionPlan",
      label: "研究与实践",
      title: "哪些结论还需要自己核实？",
      lead: "两项研究提醒我们留意作答方式与题意。它们研究的是其他问卷，无法提供费马 DISC60 的信度、效度或人群常模。",
      blocks: [
        {
          type: "evidenceScope",
          items: [
            {
              title: "作答形式会影响比较",
              sample: "103 名大学生 · DISCUS",
              contrast: "自比式与常模式版本",
              finding: "两个版本的测量结果不等价",
              limit: "旧版次数与新版频率分数应分别阅读，不能换算成进步幅度。",
              source: {
                href: "https://doi.org/10.1111/1467-9450.00253",
                label: "Martinussen 等（2001）"
              }
            },
            {
              title: "反向措辞需要细读",
              sample: "700 名受访者 · 疲劳量表 MFI-20",
              contrast: "比较同向与混合方向的题目",
              finding: "未见反向措辞能防止作答偏差的证据",
              limit: "读完每道题再选频率。反向计分不能保证回答准确。",
              source: {
                href: "https://doi.org/10.1371/journal.pone.0068967",
                label: "van Sonderen 等（2013）"
              }
            }
          ]
        },
        {
          type: "note",
          title: "留下一张交接记录",
          text: "下次开会后，写下谁在什么时候完成什么，请接手人用自己的话复述。两天后对照实际进度，看看哪一句还需要改。"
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
      label: "常见问题",
      title: "作答与报告常见问题",
      lead: "开始前，先确认进度如何保存、哪些内容免费，以及分数能用在哪里。",
      blocks: []
    }
  ],
  faq: [
    {
      question: "DISC 测试免费吗？",
      answer: "无需注册或填写邮箱即可作答。四个分数、结果组合和基础解读免费，深度报告可按次选购。"
    },
    {
      question: "刷新后可以继续吗？",
      answer: "浏览器允许存储时，未交卷的进度会在当前标签页保留最多 24 小时。关闭标签页或更换设备后可能无法恢复。"
    },
    {
      question: "75 分代表超过了 75% 的人吗？",
      answer: "不代表。75 分对应这个方向计分后的平均值 4。四项分数分别换算，加起来不一定是 100。"
    },
    {
      question: "分数接近就算并列吗？",
      answer: "只有原始总分相同才是同分。接近的方向可以一起阅读，同时保留各自的实际读数。"
    },
    {
      question: "四项都接近说明什么？",
      answer: "本次回答很难区分四个方向。请回想具体分工和情境，不能由此判断能力全面或适应性高。"
    },
    {
      question: "能用 DISC 决定录用谁吗？",
      answer: "不能。适合用来讨论任务交接或沟通习惯，不能替代岗位能力评估或临床诊断。"
    },
    {
      question: "这是 Everything DiSC® 吗？",
      answer: "这是费马自主设计的 60 题行为频率自评，与 Everything DiSC® 分属不同产品。"
    }
  ],
  closing: {
    title: "从一次真实合作开始",
    subtitle: "想好最近一起做过的一件事，再选出你通常会采取的行动。",
    trustBadges: [
      "无需注册",
      "基础结果免费",
      "预计 5–8 分钟"
    ]
  }
};
