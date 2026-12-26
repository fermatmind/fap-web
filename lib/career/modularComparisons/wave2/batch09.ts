import type { ModularComparisonSpec } from "../../modularComparison";

export const wave2Batch09: readonly ModularComparisonSpec[] = [
  {
    "pairId": "educational-guidance-and-career-counselors-and-advisors-vs-mental-health-counselors",
    "locale": "zh",
    "title": "教育指导与职业顾问 vs 心理咨询从业者：升学判断和咨询求助怎么分工？",
    "description": "从选科、退课和转介的纸面记录看清教育指导与心理支持的不同交付、信息权限和用工条件。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "学生今天要确认退课时限，同时希望约一次心理咨询。教育指导人员先把适用的学业规则和负责部门讲清楚。心理咨询从业者按服务范围接收咨询需求和授权信息。喜欢帮学生看清专业、课程或求职选项，可以选教育和生涯方向；想承担专业咨询服务，需要另查岗位训练与权限。",
      "roleA": {
        "badgeTitle": "教育指导与职业顾问",
        "riasecLabel": "霍兰德 前三维 SCE",
        "aliases": "升学指导、生涯指导、职业顾问",
        "keywords": "选科、学业要求、职业路径与转介"
      },
      "roleB": {
        "badgeTitle": "心理咨询从业者",
        "riasecLabel": "霍兰德 前三维 SIC · 档案码 SI",
        "aliases": "心理咨询、心理支持服务",
        "keywords": "服务边界、预约转介、专业记录"
      },
      "interviewBoundaryTitle": "面谈把咨询服务和学校程序分开",
      "interviewBoundaryQuestions": [
        "招生和毕业规则由谁最终确认，顾问能否办理学籍变更？",
        "谁能看咨询记录，谁负责接收转介及监督服务？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 SCE 与 SI。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "同一位学生有两条待办",
      "summary": "学业事项有时限和审批人，心理服务有接收权限。",
      "ariaLabel": "学业侧处理课程规则，咨询侧只接收授权范围内的预约信息",
      "leftZoneTitle": "教育指导侧核清选项",
      "leftSteps": [
        {
          "title": "确认规则",
          "detail": "找适用年级、专业、时间和有权负责部门。"
        },
        {
          "title": "解释选择",
          "detail": "把可提请办理的事项与未知条件列清。"
        },
        {
          "title": "交到相应窗口",
          "detail": "告诉学生下一步由谁办理，是否需要另填材料。"
        }
      ],
      "centerZoneTitle": "控制交接的内容",
      "upperBridge": {
        "title": "返回可告知的安排",
        "line1": "按授权回传是否收到预约。",
        "line2": "不把预约进度当作学籍处理或咨询结论。"
      },
      "lowerBridge": {
        "title": "转介只传必要信息",
        "line1": "记录学生同意传递的预约或联系字段。",
        "line2": "其余学业或会谈内容按各自权限存放。"
      },
      "rightZoneTitle": "心理咨询侧接收服务",
      "rightSteps": [
        {
          "title": "核服务范围",
          "detail": "确认预约需求、接收窗口与后续可联络时间。"
        },
        {
          "title": "保护记录",
          "detail": "按制度保留服务记录及授权。"
        },
        {
          "title": "交接下一次服务联系",
          "detail": "通知有权安排的人，记下未完成事项。"
        }
      ]
    },
    "matrix": {
      "title": "两类学生支持工作的交付",
      "summary": "后三行看入行准备、工作节奏和转岗。\n\n选校内指导，可问第一学期要看的是学分台账、课程先修条件，还是升学和就业安排。遇到想改方向的学生，先把几个可行路径及可能延长的时间说明，随后明确真正能改课程的人。咨询方向则要把约见、知情同意和个案记录分开，先核服务授权与当地执业范围。在同一组织，二者可以协同，但不应把学生的私密会谈直接写进课务审批。\n\n工作代价也来自流程：指导遇到选课窗口，会有多名学生同时需要可核信息；咨询侧要保护记录、处理复核并跟进约定。不要由一个学校或机构的班表判断整个行业。可找一张公开选课规则和一份匿名的合规记录流程，试写两个给不同收件人的短件，看看自己更愿意长期处理哪一类材料。\n\n课程计划适用于解释毕业条件或转学手续时，只需要能辨识适用规则及学生要办的事项。预约与咨询记录有自己不同的使用人、使用目的和保密要求。教育侧可以记录把预约需求转给谁、是否收到回复；服务侧应依实际授权决定回传哪些字段，避免把会谈细节拉进学业审查。遇到需要照护升级的情况，机构需要预先说明值班安排和接收人；没有职权的人可以保留事实、按流程沟通。面谈时可以用没有个人身份的虚拟场景，问两个系统中各会留下些什么，谁能够查看及修改。\n\n也可用一份公开课务规则练口头说明，把最终由学生、课务端或持证专业人员处理的下一步分别列出。",
      "roleAColumn": "教育与生涯指导",
      "roleBColumn": "心理咨询和心理支持",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "主要问题",
          "roleA": "课程、专业或职业选择有哪些规则与后果？",
          "roleB": "当事人希望获得什么服务，属于谁的服务权限？",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "交付",
          "roleA": "选项清单、规则出处、办理路径与进度。",
          "roleB": "服务记录或转介、预约和督导所需信息。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "第一批材料",
          "roleA": "当前培养方案、通知、开放期限和学生目标。",
          "roleB": "授权的资料、机构服务范围与转介流程。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "决策权",
          "roleA": "解释规则并协助联系，有权部门处理变更。",
          "roleB": "按训练、岗位与机构制度提供服务，诊断治疗另有边界。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "入行准备",
          "roleA": "展示能把政策讲清并写出不同选择的代价。",
          "roleB": "展示怎样记录服务权限和转介信息，核训练与督导。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "工作时间",
          "roleA": "核选课、招生或就业季的咨询量。",
          "roleB": "核会谈安排、专业记录与督导所占时间。",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "转岗准备",
          "roleA": "沟通经验可用，专业服务另补训练和监督。",
          "roleB": "转介和倾听经验可用，另学学校程序与职业信息。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "退课时限与求助预约同时出现",
      "summary": "纸面案例只判断资料可否交接和由谁核准。",
      "triggerLabel": "先核截止时间和授权：",
      "triggerBody": "学校有一条退课截止规则。学生只同意让排期人员收联系方式。",
      "triggerCaveat": "只把授权字段用于预约，其他资料不随转介流转。",
      "rows": [
        {
          "stage": "查学业窗口",
          "roleLabel": "教育指导侧",
          "tone": "roleA",
          "verifiedFacts": "公告列明办理的截止时间。",
          "openGaps": "学生还没提出正式退课申请。",
          "actionAndApproval": "告知规则及负责部门，不先变更记录。"
        },
        {
          "stage": "接收限用途信息",
          "roleLabel": "咨询协调侧",
          "tone": "roleB",
          "verifiedFacts": "学生同意必要的预约联系。",
          "openGaps": "没有授权接收额外学业或会谈记录。",
          "actionAndApproval": "按许可安排下一次沟通并保留接收状态。"
        }
      ],
      "recoveryAcceptanceTitle": "两方接手后能核对什么",
      "recoveryAcceptanceCriteria": "学生能找到对应部门和时间，两方只保留各自权限内记录。",
      "defenseLayerNote": "取得联系方式不代表有权限分享学业材料或专业记录。"
    },
    "payAndCerts": {
      "title": "大陆行业数据与岗位服务范围",
      "summary": "教育业和卫生社会工作是不同门类。行业均值不等于学校顾问或心理咨询的岗位收入。",
      "salaryHeading": "2025 年城镇单位行业工资",
      "salaryBody": "国家统计局 2025 年表 2、表 5：教育业城镇非私营单位就业人员税前年均工资 133,539 元，城镇私营单位为 63,908 元；卫生和社会工作分别为 146,266 元和 75,631 元。\n\n两类统计按单位门类及所有制覆盖多种工作，不能代表两岗工资差。\n\n比较同城、同聘期的固定薪与服务费，单独列课外活动、会谈、记录及督导时间。先问岗位以联系、登记还是专业服务为主，再研究绩效和责任是否写进合同。",
      "certs": [
        {
          "name": "心理咨询工作边界",
          "officialScope": "《中华人民共和国精神卫生法》第 23 条规定，心理咨询人员不得从事心理治疗，也不得诊断或治疗精神障碍。发现来访者可能患有精神障碍的，应建议到符合法定条件的医疗机构就诊。",
          "workplaceBoundary": "机构可明确心理健康支持、会谈记录及转介的实际分工，训练或督导不能扩大法定权限。保护来访者隐私并履行保密义务。",
          "verificationTips": "核对实际部门的服务范围、督导及使用的记录权限。",
          "officialLinks": [
            {
              "label": "《精神卫生法》第 23 条",
              "href": "https://wjw.beijing.gov.cn/zwgk_20040/zcwj2022/flfg/202304/t20230407_2992810.html",
              "note": "核对心理咨询、心理治疗与精神障碍诊治的边界，以及应建议就医的情形。"
            }
          ]
        },
        {
          "name": "高校辅导员的选聘与岗位职责",
          "officialScope": "教育部《普通高等学校辅导员队伍建设规定》规定高校辅导员队伍的职责和选聘，并列职业规划与就业创业指导工作。",
          "workplaceBoundary": "政策适用于制度所称辅导员岗位。学校另设的就业中心和心理咨询岗位须分别核其招聘资格、记录范围及转介职责。",
          "verificationTips": "核对岗位是院系专兼职辅导员、校就业服务人员还是专业咨询人员，并问各自的考核材料。",
          "officialLinks": [
            {
              "label": "教育部高校辅导员队伍建设规定",
              "href": "https://www.moe.gov.cn/jyb_xxgk/xxgk/zhengce/guizhang/202112/t20211206_585050.html",
              "note": "核对选聘和职业规划、就业创业指导职责。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "问清服务量和权限",
      "interviewChecklistQuestions": [
        {
          "label": "岗位对象",
          "question": "是在校学生、求职者，还是进入专业服务流程的来访者？"
        },
        {
          "label": "书面职责",
          "question": "活动、预约、个人服务、记录与督导各算哪一项工作？"
        }
      ]
    },
    "checklist": {
      "title": "找你愿意长期练的支持任务",
      "summary": "各选一项能展示的能力与工作条件。",
      "skillsHeading": "可准备的教学示例",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "把学校规则写成两个选项",
          "summary": "说明各选项要联系谁和需要确认的截止日期。",
          "interviewQuestions": [
            "通知发生变化时哪个部门发布有效口径？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "记录授权与转介",
          "summary": "示范什么信息可移交、由谁接收。",
          "interviewQuestions": [
            "谁复查服务记录和转介授权？"
          ]
        }
      ],
      "conditionsHeading": "选择服务环境",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "按学期或求职周期",
          "summary": "了解招生、选课及实习期限的工作强度。",
          "interviewQuestions": [
            "咨询与行政办理是否由同一岗位承担？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "预约、记录与督导",
          "summary": "检查安排给会谈以外任务的时间。",
          "interviewQuestions": [
            "记录和督导算不算服务工时？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "不移交专业记录时，接收方可以回报什么？"
      ],
      "crossTrackNote": "共同的沟通能力可以迁移，岗位的发展方向仍取决于你想完成学业规划还是提供专业咨询。",
      "offlinePrintHint": "面谈前用没有个人信息的示例标出可共享信息、记录人和授权人。"
    },
    "desktopExercise": {
      "sectionTitle": "五分钟纸面试做：截止前要交给谁",
      "summary": "请选择教育指导或咨询排期，用下面的教学记录写一条回执。",
      "publicLinks": [
        {
          "label": "北京科技大学｜心理咨询接待及保密须知",
          "href": "https://xinli.ustb.edu.cn/info/1026/1402.htm",
          "note": "预约通知与专业记录分开。题面字段和转交权限按模拟资料。"
        }
      ],
      "factSummary": "教学表 M8：周五 16:30 为申请截止，学生在周五 14:15 询问。\n\n学生允许把电话和可预约时段发给咨询排期人员，未授权共享学籍或会谈记录。教务窗口有权批准退课，但本题尚未收到批准。排期方可确认收件，题面没有预约确认。\n\n桌面收件卡分三栏：学习事项交办、允许分享的信息、尚未确认的预约。把本次接触时间和办理期限先用同一时区写出，剩余时间从接触时点算。向教务窗口只说明要核哪条办理期限，由该窗口给正式结果。若接到写给预约端的回函，只记录本人授权的联系方式及希望时段，别转述成绩、谈话或学生为何来咨询。偏好时段只说明可能有空，不等于约成。两份纸分别标明发送与接收的人，不把角色并成一个审批人。\n\n学业记录另列拟申请事项和截止时间。咨询预约只填经同意的联系字段，并在副本上写回传到哪个窗口。没有回执便维持待办。",
      "taskA": {
        "title": "教育侧回执",
        "instruction": "计算截止前还剩多少，注明审批人和获准转交的内容。"
      },
      "taskB": {
        "title": "排期侧回执",
        "instruction": "计算剩余时间，注明审批人、允许回复什么及不该索取什么。"
      },
      "rubricTitle": "三点自查",
      "rubricPassRule": "两条共用和本轨一条必须对上。",
      "rubricItems": [
        "共用：根据给定时间计算剩余时长。",
        "共用：教务窗口审批，资料只传授权项。",
        "教育：指向教务窗口，并写可给排期的两个字段。",
        "排期：只确认收件状态，不索取学籍与会谈记录。"
      ],
      "sampleAnswerA": "14:15 到 16:30 还剩 2 小时 15 分钟。向教务窗口核退课流程；题面没证明已提交或获批。只传授权电话和可约时段，预约尚未确认。",
      "sampleAnswerB": "剩余 2 小时 15 分钟，教务窗口有审批权；题面未证实退课申请已收。排期只确认授权电话及可约时段，预约也待确认，不索取学籍或会谈记录。",
      "publicLinksHeading": "身份与任务来源：",
      "factSummaryHeading": "教学时限表：",
      "sampleAnswerALabel": "教育侧回执示例：",
      "sampleAnswerBLabel": "排期侧回执示例：",
      "rubricHeading": "每轨自检：共用项和本轨项",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "继续比较一项学生支持工作",
      "summary": "按下一步要核的职责和职缺条件选一个入口。",
      "cards": [
        {
          "id": "compare",
          "badge": "职业对比",
          "meta": "相邻支持角色",
          "tone": "neutral",
          "title": "看看另一种学生或咨询支持岗位",
          "description": "比较信息、转介和专业服务各自交给谁。",
          "purposeHint": "用于选择其他相关方向",
          "ctaLabel": "查找相邻支持岗位对照",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "面谈备忘",
          "meta": "权限和训练",
          "tone": "neutral",
          "title": "记下学生服务的分工问题",
          "description": "将想问的办事权限、督导和记录处理纳入工作单。",
          "purposeHint": "用于核具体岗位",
          "ctaLabel": "保存学生支持提问",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "兴趣探索",
          "meta": "霍兰德 60 题",
          "tone": "roleA",
          "title": "比较教育或咨询活动的兴趣",
          "description": "想想更愿意整理课程选择还是围绕服务需求沟通。",
          "purposeHint": "尚在探索时使用",
          "ctaLabel": "查看教育支持活动偏好",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "工作方式",
          "meta": "时限与预约",
          "tone": "roleB",
          "title": "衡量期限和会谈节奏",
          "description": "对照学期周期、预约、回访和记录负担。",
          "purposeHint": "用于评估工作条件",
          "ctaLabel": "探索支持岗位工作节奏",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "阅读两种职业档案",
      "profileLinks": [
        {
          "label": "教育指导与职业顾问岗位档案",
          "href": "/zh/career/jobs/educational-guidance-and-career-counselors-and-advisors"
        },
        {
          "label": "心理咨询从业者岗位档案",
          "href": "/zh/career/jobs/mental-health-counselors"
        }
      ]
    },
    "faqs": [
      {
        "id": "role",
        "question": "升学顾问和心理咨询工作都靠沟通，怎么选？",
        "answer": "想查学校政策、讲明课程选择和就业机会，可以看教育指导。高校辅导员规定同时列有生涯就业指导和协助心理健康教育两项职责。看招聘时问清你负责课程和职业资源，还是在学校心理服务平台承担咨询；后者另查训练、隐私和机构授权。"
      },
      {
        "id": "pay",
        "question": "行业工资哪个高就选哪个吗？",
        "answer": "校内岗位先看聘期、固定等级和带班或个案工作的限度；机构咨询再拆按次给付、空档、督导和文书时间。校内定级核课程指引、转介责任及个案记录是否纳入；咨询则看可接受的督导记录和在授权内承担的个案工作。只排预约、录表而没有专业复核的岗位，不能当成相同的实践资历。按同城同级计算全年保证收入及有薪工时，假期、取消个案和自付督导费另列。"
      },
      {
        "id": "authority",
        "question": "教育顾问能决定学生退课吗？",
        "answer": "教育顾问可以解读流程并联系有权部门。决定由学校规定的角色作出。"
      },
      {
        "id": "privacy",
        "question": "达到转介条件时能共享整份学生记录吗？",
        "answer": "应根据授权和流程只分享必要信息。学业资料与咨询记录各有管理权限，不把预约需要扩大为全部资料共享。"
      },
      {
        "id": "software",
        "question": "咨询预约工具能代替人工判断吗？",
        "answer": "它可以提供预约和整理清单，解释规则、确认授权及服务边界仍由有权人员进行。"
      },
      {
        "id": "move",
        "question": "做过教育指导就可以转专业咨询吗？",
        "answer": "教育指导的沟通和转介经验可以延用。心理咨询人员在大陆不得做心理治疗，也无精神障碍诊断和治疗权限。遇可能患有精神障碍的来访者，建议到符合规定的医疗机构就诊。训练、督导及用人单位准入另核。"
      },
      {
        "id": "career-transition-1",
        "question": "学业选择有人提出，谁能让它生效？",
        "answer": "顾问可以拿培养方案、选科规则或招生简章说明哪些要求已经满足，并把适用年级、期限和办理窗口核清。处分、学籍变更、例外申请及最终录取应分开对照，学生同意一个建议并不会把它变成正式办理结果。咨询侧可以接收适当的服务需求，按服务协议及权限记录安排。把异地转学、职业咨询或课程调整拿来比，问题都可以追到一份权威规则和一个能办理的窗口；心理服务则要先确认谁能提供服务、回传哪些信息和下一步安排。对求职者来说，哪种岗位更接近你想做的事，要看你愿意解释公开规则，还是希望在专业监督下负责来访需求和服务过程。"
      },
      {
        "id": "career-transition-3",
        "question": "从学校指导转咨询服务，先补哪种能被别人验证的能力？",
        "answer": "先把你已做过的工作分类。把学分缺口讲成学生可以选择的路线、说明哪个窗口办理和期限，是教育指导里可展示的能力。将咨询服务的预约信息、知情同意和转介状态记清，是服务交接能力。两者可以共享沟通和追踪经验，跨岗仍需分别核相关培训、督导和医疗机构内的法定边界。准备两份不含个人信息的工作单比写一串课程名称更直观：给一个申请晚于截止的学生列仍可询问的窗口，再给接收方一张仅含授权项的预约记录，并指出哪一项等别人确认。\n\n读岗位的年度指标和日常交件。若看的是出席、续费、签约或成交，工作常需要为招生和项目运营服务；若交课程规划、去向追踪或复杂政策说明，要查你能接触哪些权威规则、能否提交例外而不承诺结果。咨询类招聘则把服务量、督导安排、未结案的交接和夜间接收范围各自核清。学校、企业和机构可能把两种工作写进一个标题，要求查看实际岗位描述及近期交件类型。把承担的工作、收到的支持及能独立完成的一步写下来，对照自己想练的能力再做决定。"
      }
    ],
    "sourceGroups": [
      {
        "id": "cn-local-work-originals",
        "title": "中国大陆高校分工及培养原件",
        "links": [
          {
            "label": "教育部：普通高等学校辅导员队伍建设规定",
            "href": "https://www.moe.gov.cn/jyb_xxgk/xxgk/zhengce/guizhang/202112/t20211206_585050.html",
            "note": "第四条分列职业规划就业服务与协助心理健康机构。"
          },
          {
            "label": "高等学校学生心理健康教育指导纲要",
            "href": "https://www.moe.gov.cn/srcsite/A12/moe_1407/s3020/201807/t20180713_342992.html?from=timeline&isappinstalled=0",
            "note": "区分高校心理教育和咨询平台的任务。"
          },
          {
            "label": "教育部：加强学生心理健康管理工作的通知",
            "href": "https://www.moe.gov.cn/srcsite/A12/moe_1407/s3020/202107/t20210720_545789.html",
            "note": "涉及学校咨询服务、专职教师配置及送医协作，具体工作权限由岗位安排明确。"
          },
          {
            "label": "大学生职业发展与就业指导课程评审标准",
            "href": "https://www.moe.gov.cn/srcsite/A15/s3265/202402/W020240206497185019213.pdf",
            "note": "课程目标、选岗和求职能力的比较入口。"
          }
        ]
      },
      {
        "id": "roles",
        "title": "两类工作任务",
        "links": [
          {
            "label": "教育职业指导任务",
            "href": "https://www.onetonline.org/link/summary/21-1012.00",
            "note": "对照学业规划、资源与职业指导。"
          },
          {
            "label": "心理咨询工作任务",
            "href": "https://www.onetonline.org/link/summary/21-1014.00",
            "note": "用于理解职责，不当作大陆资格规定。"
          }
        ]
      },
      {
        "id": "cn-pay",
        "title": "行业工资表",
        "links": [
          {
            "label": "国家统计局 2025 教育与卫生行业工资",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "核表 2、表 5 的单位与行业范围。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "educational-guidance-and-career-counselors-and-advisors-vs-mental-health-counselors",
    "locale": "en",
    "title": "School and Career Counselor vs. Mental Health Counselor: Ask who owns the academic action and the counseling record",
    "description": "Compare student planning with licensed mental health counseling, including referral, record access and separate credential pathways.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "A student needs to check a withdrawal deadline and requests a counseling appointment. The educational or career counselor helps clarify the academic decision and connects the student with the right office. The mental health counselor addresses counseling needs under professional rules. Choose education or career advising if you want to help people navigate programs and career choices. Choose mental health counseling if you want to train for clinical counseling within a defined scope.",
      "roleA": {
        "badgeTitle": "Educational, Guidance, and Career Counselors and Advisors",
        "riasecLabel": "Holland top 3 SCE",
        "aliases": "School counselor, academic advisor, career counselor",
        "keywords": "Graduation requirements, career options, campus referral"
      },
      "roleB": {
        "badgeTitle": "Mental Health Counselors",
        "riasecLabel": "Holland top 3 SIC · profile code SI",
        "aliases": "Mental health counselor",
        "keywords": "Counseling services, referrals, professional records"
      },
      "interviewBoundaryTitle": "Ask who owns the academic action and the counseling record",
      "interviewBoundaryQuestions": [
        "Does the role confirm program requirements or refer students to the registrar?",
        "What credential, supervision and record access apply to individual counseling?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report SCE and SI. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "Keep the academic clock and referral separate",
      "summary": "A student can receive help from both services with different records and decision owners.",
      "ariaLabel": "Education planning and counseling exchange only authorized scheduling information",
      "leftZoneTitle": "Clarify the education or career decision",
      "leftSteps": [
        {
          "title": "Locate the applicable rule",
          "detail": "Check the current requirement, deadline and office responsible."
        },
        {
          "title": "Lay out choices",
          "detail": "Explain practical next steps and which data are still missing."
        },
        {
          "title": "Confirm the owner",
          "detail": "Refer registration decisions to the authorized academic office."
        }
      ],
      "centerZoneTitle": "A purpose-limited handoff",
      "upperBridge": {
        "title": "Return the coordination status",
        "line1": "Say whether contact or scheduling is pending if permitted.",
        "line2": "Do not promise an academic or counseling outcome."
      },
      "lowerBridge": {
        "title": "Send only permitted referral details",
        "line1": "Share the scheduling information that the student has authorized.",
        "line2": "Exclude counseling content from the academic record."
      },
      "rightZoneTitle": "Provide counseling within assigned scope",
      "rightSteps": [
        {
          "title": "Define the referral",
          "detail": "Clarify the service requested and the agreed contact route."
        },
        {
          "title": "Set the record boundary",
          "detail": "Keep professional records in the authorized service and restrict access."
        },
        {
          "title": "Coordinate next contact",
          "detail": "Record the status and follow-up appointment under facility policy and credential scope."
        }
      ]
    },
    "matrix": {
      "title": "Compare two service activities, not one job title",
      "summary": "Open the other rows for preparation, appointment and mobility.\n\nChoose the school or college path if you want your work to end in an explainable education decision. A student comparing two schedules might need a prerequisite check, an estimate of credits left and the name of the office that can approve a change. In a counseling service the records, review route and first authorized client contact are a different kind of assignment. When a case crosses the two services, discuss only what is appropriate to the receiving party and document the basis for the transfer.\n\nThe U.S. licensing and education routes are administered by states, and a public school credential concerns a particular education setting. California CTC publishes the PPS school counseling authorization. Its Board of Behavioral Sciences administers APCC registration and LPCC licensure separately. New York has an education certificate for school counselors and a separate Office of the Professions route for mental health counselors. New York’s school counseling certificate specifies relevant K–12 practicum and internship work. The two states illustrate why private clinic, school and college job postings should be checked against the setting and duties.\n\nIt starts with making the next person’s work possible. In education advising, keep the intake question separate from the institution’s answer, include the catalogue or program rule, and tell the student what documentation a reviewer actually needs. On a counseling team, show that you can identify the purpose, pass only material you are permitted to share and avoid filling missing information with assumptions. A practice example can contain a blank form with a mock profile and a statement of what stays in each system. Show how you ask a supervisor about a boundary without disclosing irrelevant details. A portfolio can demonstrate both kinds of communication without the original student or client records.",
      "roleAColumn": "Education and career support",
      "roleBColumn": "Mental health counseling",
      "expandButtonLabel": "Show 3 more: Training, Calendar, Moving across",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "Main deliverable",
          "roleA": "A program plan, decision aid or referral with a responsible office.",
          "roleB": "A counseling service record or a professional referral under assigned scope.",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "Primary evidence",
          "roleA": "Program rules, deadlines, prior coursework and career information.",
          "roleB": "Client-provided information and authorized service records.",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "Decisions in scope",
          "roleA": "Explain requirements and options, and refer record changes to the registrar or designated office.",
          "roleB": "Provide authorized counseling services and refer requests outside scope.",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "Records",
          "roleA": "Keep student advising notes in approved academic systems.",
          "roleB": "Protect counseling records and share only under the applicable process.",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "Training",
          "roleA": "Verify school credential rules or the actual academic or career advising appointment.",
          "roleB": "Verify the state credential, supervised experience and scope for independent clinical work.",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "Calendar",
          "roleA": "Ask which periods carry enrollment, placement or career-service deadlines.",
          "roleB": "Ask how appointments, supervision and documentation time are allocated.",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "Moving across",
          "roleA": "Interviewing and resource knowledge transfer; clinical work needs its own route.",
          "roleB": "Referral coordination transfers; build knowledge of educational pathways and campus rules.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "A student wants a timetable answer and a referral",
      "summary": "This tabletop case covers administrative handoffs and record permissions only.",
      "triggerLabel": "The withdrawal date is approaching: ",
      "triggerBody": "The student asks for an appointment in addition to help with an academic deadline.",
      "triggerCaveat": "Separate the deadline question from authorization to share information.",
      "rows": [
        {
          "stage": "Clarify the school deadline",
          "roleLabel": "Advising office",
          "tone": "roleA",
          "verifiedFacts": "The catalog lists a date and an academic office.",
          "openGaps": "The student has not asked anyone to change the record.",
          "actionAndApproval": "Clarify the deadline, give the student options and route any authorized request to the responsible office."
        },
        {
          "stage": "Confirm the permitted referral",
          "roleLabel": "Counseling service",
          "tone": "roleB",
          "verifiedFacts": "The student allows contact for scheduling.",
          "openGaps": "Nothing authorizes sending professional notes back to advising.",
          "actionAndApproval": "Use the agreed route for scheduling and preserve the service's separate records."
        }
      ],
      "recoveryAcceptanceTitle": "Completion of the handoff",
      "recoveryAcceptanceCriteria": "The student can identify the deadline, next office and pending steps without sharing extra personal information.",
      "defenseLayerNote": "Appointment coordination can be documented without discussing counseling content."
    },
    "payAndCerts": {
      "title": "U.S. pay series and credential pathways",
      "summary": "One wage series is specific to education and career counselors. The other combines several counseling occupations.",
      "salaryHeading": "May 2025 national wage references",
      "salaryBody": "May 2025 U.S. BLS OEWS median annual wage was $64,330 for educational, guidance and career counselors and advisors (21-1012). The $59,350 figure covers a broader category, Substance Abuse, Behavioral Disorder, and Mental Health Counselors (21-1018). It does not isolate mental health counselors. Both are U.S. employee wage estimates in dollars, excluding self-employment, and cannot establish a two-occupation pay gap. In order from the 10th to the 90th percentile (10th, 25th, 50th, 75th, 90th), the May 2025 national annual rows are School and career counseling: $45,020, $51,270, $64,330, $82,870, $104,770; and Combined substance abuse, behavioral disorder and mental health counseling: $38,940, $47,100, $59,350, $76,530, $97,590.\n\nSchool counseling requirements depend on state and setting. Clinical mental health counseling has a distinct state licensure route. New York's school counselor certificate and Texas or Florida's mental health counseling credentials illustrate different functions and jurisdictional rules.\n\nCompare same-market roles by guaranteed pay over the same calendar, appointment load, paid documentation or supervision, and whether the position includes counseling under a clinical credential. Do not extrapolate a variable or per-session amount as if every scheduled slot were guaranteed. On the offer, ask which tasks qualify for paid preparation, when supervision is scheduled and what happens to pay during academic breaks. In a counseling setting, distinguish time with clients from documentation and supervision, and check any fee or reimbursement for required training. On the advising side, compare appointment expectations with group events or admissions season, and note if some duties require a separate contract. The source comparison describes different occupational coverage. A signed compensation schedule is the right basis for aligning the two offers over the same months.",
      "certs": [
        {
          "name": "Education appointment and state credential",
          "officialScope": "State credentials can apply to school counseling. Other educational or career advising roles may have different requirements.",
          "workplaceBoundary": "Separate the school's appointment requirements from licensing for clinical counseling.",
          "verificationTips": "Check the role and jurisdiction before counting a degree or experience toward eligibility.",
          "officialLinks": [
            {
              "label": "New York State Education Department school counselor credential",
              "href": "https://www.nysed.gov/teaching-initiatives/school-counselor",
              "note": "See New York's school counselor certificate."
            }
          ]
        },
        {
          "name": "State clinical counseling routes",
          "officialScope": "Texas BHEC lists an LPC route and Florida lists an LMHC route.",
          "workplaceBoundary": "The routes are state-specific and distinct from a school's appointment policy.",
          "verificationTips": "Compare the relevant state's education, supervised experience and examination information.",
          "officialLinks": [
            {
              "label": "Texas BHEC LPC application requirements",
              "href": "https://bhec.texas.gov/texas-state-board-of-examiners-of-professional-counselors/faqs-lpc/professional-counselors-applying-for-a-license/",
              "note": "Verify the Texas credential."
            },
            {
              "label": "Florida mental health counselor license route",
              "href": "https://floridasmentalhealthprofessions.gov/licensed-mental-health-counselor/",
              "note": "Verify requirements for the Florida role."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Questions about work and training",
      "interviewChecklistQuestions": [
        {
          "label": "Role access",
          "question": "Which academic records or counseling records would this assignment let you see?"
        },
        {
          "label": "Workload",
          "question": "What time is paid for follow-up, documentation, supervision or appointment no-shows?"
        }
      ]
    },
    "checklist": {
      "title": "Choose an advising or referral work sample",
      "summary": "Pick a condition to verify before accepting a role.",
      "skillsHeading": "Work samples",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "Explain a deadline and a decision path",
          "summary": "Use a teaching catalog and give a student the next authorized action.",
          "interviewQuestions": [
            "Who confirms an exception to a program deadline?"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "Document a limited referral",
          "summary": "Write what the person authorized to be shared and what is pending.",
          "interviewQuestions": [
            "Who reviews a service record and the sharing policy?"
          ]
        }
      ],
      "conditionsHeading": "Conditions to check",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "Enrollment or career cycles",
          "summary": "Consider repeated deadlines and coordination across academic offices.",
          "interviewQuestions": [
            "Which times of year carry extra student appointments?"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "Session and documentation time",
          "summary": "Ask how supervision and record review fit with appointments.",
          "interviewQuestions": [
            "How much of each week is allocated to documentation and supervision?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Who can confirm that a referral was received without revealing professional notes?"
      ],
      "crossTrackNote": "Shared communication skills transfer. Decide whether you want to work primarily with course and career choices or train for professional counseling.",
      "offlinePrintHint": "Bring a de-identified teaching example and mark the information each person is allowed to receive."
    },
    "desktopExercise": {
      "sectionTitle": "Five-minute paper drill: a deadline and a limited referral",
      "summary": "Choose an office. Use only the administrative teaching sheet; no health judgments are required.",
      "publicLinks": [
        {
          "label": "U.S. Department of Education | FERPA consent and exceptions",
          "href": "https://studentprivacy.ed.gov/ferpa",
          "note": "See §§99.30–99.31 for education records. The drill gives its own field-level permissions."
        }
      ],
      "factSummary": "Training card S4. The registrar accepts course withdrawal requests until 17:00 on Thursday. At 15:30 Thursday the student asks about the deadline and authorizes sharing only a contact number and a preferred time with the counseling scheduling desk.\n\nNo authorization exists to share academic records or counseling notes. The registrar alone approves withdrawals. Counseling scheduling can acknowledge receipt of authorized contact details only.\n\nThe remaining time is measured to the stated withdrawal deadline, from the timestamp on the intake note. Do not count an appointment as booked; the material includes only someone's preferred time. For the short scheduling reply, record the minimum information received and state whether any facts about withdrawal were transferred. The policy in the sheet is complete for the exercise. Do not assume anyone has wider permission just because the student asks both desks for help. Label the desk on each note.\n\nSubmit a course note and referral receipt separately. Missing approval remains visible on the appropriate form.",
      "taskA": {
        "title": "Advising office note",
        "instruction": "Calculate time until deadline, identify the decision owner, and state which information may be sent and what must stay put."
      },
      "taskB": {
        "title": "Scheduling desk note",
        "instruction": "Calculate time until deadline, name the decision owner and explain what the referral receipt may confirm."
      },
      "rubricTitle": "Review the handoff",
      "rubricPassRule": "Meet two common criteria and the item for your desk.",
      "rubricItems": [
        "Both: compute the time remaining to the deadline.",
        "Both: identify the registrar and the limit on sharing.",
        "Advising: give the student the authorized next office for withdrawal.",
        "Scheduling: confirm receipt of permitted details only."
      ],
      "sampleAnswerA": "There are 90 minutes until 17:00. Direct the student to the registrar, who decides withdrawals. Send only the authorized phone number and preferred time to scheduling. Keep academic and counseling content out of the handoff. The exercise does not establish submission or approval. No appointment is confirmed.",
      "sampleAnswerB": "15:30 to 17:00 gives 90 minutes. The registrar is the only withdrawal approver. The scheduling desk may acknowledge the authorized contact number and preferred time. The appointment is unconfirmed. No withdrawal submission or approval is recorded. There is no evidence that withdrawal information or a counseling record was transferred.",
      "publicLinksHeading": "Advising task reference: ",
      "factSummaryHeading": "Referral card S4: ",
      "sampleAnswerALabel": "Academic office note: ",
      "sampleAnswerBLabel": "Scheduling note example: ",
      "rubricHeading": "Check the advising handoff or the intake record",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "Explore another student-support route",
      "summary": "Choose the next tool that answers a remaining question.",
      "cards": [
        {
          "id": "compare",
          "badge": "Compare",
          "meta": "Other support work",
          "tone": "neutral",
          "title": "Compare another education or support role",
          "description": "See which role owns program decisions, placement assistance or licensed services.",
          "purposeHint": "Use if considering another route",
          "ctaLabel": "Find another student support pairing",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Notes",
          "meta": "Role boundaries",
          "tone": "neutral",
          "title": "Save a question about referral responsibility",
          "description": "Write down which records and approvals belong to the position.",
          "purposeHint": "Bring to an interview",
          "ctaLabel": "Record a student-service question",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Interests",
          "meta": "Holland 60 items",
          "tone": "roleA",
          "title": "Explore different helping activities",
          "description": "Distinguish program planning from professional counseling across your interests.",
          "purposeHint": "Use early in the choice",
          "ctaLabel": "Explore advising and support interests",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Work style",
          "meta": "Calendar and contact",
          "tone": "roleB",
          "title": "Assess your preferred support rhythm",
          "description": "Think about enrollment deadlines, appointments and documentation.",
          "purposeHint": "Use before comparing workload",
          "ctaLabel": "Explore student support work style",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Individual occupation profiles",
      "profileLinks": [
        {
          "label": "Educational and career counselor or advisor profile",
          "href": "/en/career/jobs/educational-guidance-and-career-counselors-and-advisors"
        },
        {
          "label": "Mental health counseling occupation profile",
          "href": "/en/career/jobs/mental-health-counselors"
        }
      ]
    },
    "faqs": [
      {
        "id": "role",
        "question": "When would a student contact each service?",
        "answer": "Contact the education or career office for program requirements, course choices and career planning. Contact the counseling service for requests involving mental health counseling. Ask each office what it can handle."
      },
      {
        "id": "pay",
        "question": "Can I treat the higher reported median as the better offer?",
        "answer": "Use the wage figures as context. Put school terms on a paid-year basis and separate fixed salary from supplemental work. For a clinical offer, record guaranteed hours, per-session pay, cancellations and supervision costs. Ask how the school grade credits advising or referral responsibilities and how the clinical grade credits supervised work and independently reviewed cases. Scheduling or copying records without feedback does not build the same experience. Divide guaranteed annual pay by paid hours, then compare same-region, same-level offers with variable earnings kept separate."
      },
      {
        "id": "qual",
        "question": "Does a school counseling credential cover a clinical job?",
        "answer": "Do not assume it does. Check the exact appointment and state. School counseling and clinical mental health counseling have distinct requirements."
      },
      {
        "id": "privacy",
        "question": "What can be included when one office refers to another?",
        "answer": "Use the authorized and necessary referral details for that task. The academic and counseling offices should follow their separate access and record procedures."
      },
      {
        "id": "automation",
        "question": "Can scheduling tools decide what support the student needs?",
        "answer": "A tool can organize approved contact details or offer appointment slots. A counselor or designated staff member verifies scope and handles decisions and disclosures."
      },
      {
        "id": "move",
        "question": "Can academic advising lead to mental health counseling?",
        "answer": "Communication and referral experience transfer, but check the separate clinical education, supervised work and licensure pathway before treating it as a lateral move."
      },
      {
        "id": "career-transition-1",
        "question": "Where does academic advice become an institutional decision?",
        "answer": "An advisor can explain the applicable bulletin, catalogue year, prerequisites, deadlines and the effect of dropping a course. A registrar, department or other named office makes the decision under its own rules. A useful advising note states the student’s choice, the rule used, what still needs to be confirmed and where the student completes the next step. A counseling record answers a different service question. The receiving provider needs enough information to contact and serve the person within the authorized scope. The advising office does not need the counseling outcome merely to know that a referral was received. When comparing job postings, ask who controls academic approvals and whether the job would keep records in the advising system, the counseling system or both.\n\nIn a college team, an employee may need to reopen an advising conversation after a policy changes or a student transfers. Keep the applicable rules and individual service permissions attached to the date they were checked. In a counselor role, ask what responsibilities need a supervisor, who covers follow-ups and what belongs in the service record. The responsibilities in the offer tell you more about the work than a shared word in the title."
      },
      {
        "id": "career-transition-3",
        "question": "How do I tell counseling practice from course or enrollment advising in a mixed posting?",
        "answer": "Review the activity the employer counts as completed. An advising role may count plans, appointment sessions or program milestones. A provider role should make clear which services the person can perform, whether clinical supervision is required and who receives referrals outside the service. Ask the employer to describe what deadlines are busiest, how follow-up is assigned and whether any shift involves being the named contact after hours. The US board examples identify different licensing routes. A student support, enrollment or career title alone does not establish that a job includes licensed practice. Confirm the named duties as well as the credential and do not price two offers as equivalent simply because each uses the word counselor.\n\nA system can display open appointments, route approved records to a queue and record who received an item. The office still needs to check whether the student has granted permission to share a field, whether a deadline depends on a specific program rule and whether a person with the right role received the request. The tool can remind someone an outcome is missing, but it cannot treat an unreturned appointment or an unfinished course request as resolved. For career choice, ask what the job owns when the software flags an exception. Are you expected to explain the rule, decide the next available route, coordinate a referral or only record the time? Each gives a different kind of experience."
      }
    ],
    "sourceGroups": [
      {
        "id": "role",
        "title": "Role scope references",
        "links": [
          {
            "label": "Education and career advising activities",
            "href": "https://www.onetonline.org/link/summary/21-1012.00",
            "note": "Read the role's education and career support tasks."
          },
          {
            "label": "Mental health counseling activities",
            "href": "https://www.onetonline.org/link/summary/21-1014.00",
            "note": "Read the counseling occupation tasks and scope."
          }
        ]
      },
      {
        "id": "wages",
        "title": "National 2025 wage sources",
        "links": [
          {
            "label": "BLS education and career counselor national wage series",
            "href": "https://data.bls.gov/timeseries/OEUN000000000000021101213",
            "note": "Read May 2025 for SOC 21-1012."
          },
          {
            "label": "BLS combined counseling group",
            "href": "https://data.bls.gov/oesprofile/?areas=INDUSTRY,STATE,MSA&major_group=210000&measure=13&occupation=211018&year=2025",
            "note": "SOC 21-1018 includes more than mental health counseling."
          }
        ]
      },
      {
        "id": "education-and-clinical-license",
        "title": "State school credentials and clinical counseling licensure",
        "links": [
          {
            "label": "California CTC school counseling specialization",
            "href": "https://www.ctc.ca.gov/credentials/leaflets/cl-606c/",
            "note": "The School Counseling section defines PPS authority in California schools."
          },
          {
            "label": "California BBS APCC and LPCC requirements",
            "href": "https://www.bbs.ca.gov/applicants/lpcc",
            "note": "California clinical associate registration, supervised experience and licensure have their own route."
          },
          {
            "label": "New York education certificate requirements for school counselors",
            "href": "https://www.nysed.gov/teaching-initiatives/school-counselor-certificate-and-content-specialty-test-cst-requirements",
            "note": "New York specifies school counseling coursework and a K–12 practicum."
          },
          {
            "label": "New York Office of the Professions mental health counseling requirements",
            "href": "https://www.op.nysed.gov/professions/mental-health-counselors/license-requirements",
            "note": "New York maintains separate requirements for clinical mental health counseling."
          }
        ]
      },
      {
        "id": "may25-national-pay-rows",
        "title": "National wage percentiles by published occupation",
        "links": [
          {
            "label": "School and career counseling",
            "href": "https://www.onetonline.org/link/localwages/21-1012.00",
            "note": "National annual amounts at five published percentiles. Read each occupational group at its stated coverage."
          },
          {
            "label": "Combined substance abuse, behavioral disorder and mental health counseling",
            "href": "https://www.onetonline.org/link/localwages/21-1014.00",
            "note": "National annual amounts at five published percentiles. Read each occupational group at its stated coverage."
          }
        ]
      }
    ]
  },
  {
    "pairId": "educational-guidance-and-career-counselors-and-advisors-vs-mental-health-counselors",
    "locale": "zh-TW",
    "title": "學校生涯輔導教師與職涯顧問 vs 心理諮商與心理健康支持人員：問清校園工作及心理支持分工",
    "description": "看選課、實習或生涯探索怎麼與心理支持轉介分工，掌握臺灣校園任用、心理師資格及紀錄權限的差別。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "學生趕在加退選截止前來問，又想約談。學校生涯輔導教師或職涯顧問先核校系規定、時限和教務窗口；心理支持或諮商窗口依分工接收獲准的聯絡資料。想幫學生理解選課與職涯方向，可以看生涯輔導或職涯服務。想提供專業心理諮商，要另外查證照、執業和院所或機構分工。",
      "roleA": {
        "badgeTitle": "學校生涯輔導教師與職涯顧問",
        "riasecLabel": "何倫 前三維 SCE",
        "aliases": "生涯輔導教師、職涯顧問",
        "keywords": "學群探索、選課、實習與求職"
      },
      "roleB": {
        "badgeTitle": "心理諮商與心理健康支持人員",
        "riasecLabel": "何倫 前三維 SIC · 檔案碼 SI",
        "aliases": "心理健康支持、心理諮商相關職務",
        "keywords": "服務範圍、轉介與紀錄"
      },
      "interviewBoundaryTitle": "問清校園工作及心理支持分工",
      "interviewBoundaryQuestions": [
        "職缺負責學群探索、選課或就業輔導哪一類，會不會承接校務異動？",
        "誰可進行個別諮商、誰只做排程與資源轉介？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 SCE 與 SI。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "教務時限與諮商聯絡怎麼同時交接",
      "summary": "把學校程序和個人資訊權限分開寫。",
      "ariaLabel": "校園輔導與心理支持以授權的聯絡方式接續，各自保留紀錄",
      "leftZoneTitle": "學校生涯與職涯服務",
      "leftSteps": [
        {
          "title": "查適用規定",
          "detail": "確認學年、科系、選課或申請時段。"
        },
        {
          "title": "說明可選路線",
          "detail": "讓學生了解要向誰辦理及還需要什麼資料。"
        },
        {
          "title": "提醒截止及窗口",
          "detail": "由授權的教務或校務人員處理正式申請。"
        }
      ],
      "centerZoneTitle": "只用所需資訊轉介",
      "upperBridge": {
        "title": "回覆只限排程進度",
        "line1": "確認聯絡或預約是否收到。",
        "line2": "不要在教務紀錄裡寫入專業晤談內容。"
      },
      "lowerBridge": {
        "title": "提供經同意的聯絡方式",
        "line1": "把可約時段和聯絡方式交指定窗口。",
        "line2": "學業與晤談資料仍按原權限保存。"
      },
      "rightZoneTitle": "心理支持與諮商窗口",
      "rightSteps": [
        {
          "title": "釐清這次要安排的服務",
          "detail": "確認窗口和可聯絡時段。"
        },
        {
          "title": "依實務權限管理紀錄",
          "detail": "轉介、排程和專業晤談的紀錄分開。"
        },
        {
          "title": "交接後續聯繫",
          "detail": "依服務需求和機構授權安排接手人。"
        }
      ]
    },
    "matrix": {
      "title": "職涯協助與心理服務各交什麼",
      "summary": "另外三列比較帶訓、時間與轉任。\n\n想進校園輔導，可問職缺是在課務、學涯、升學、生涯或校內專業輔導哪一個範圍。協助學生查先修規定和選課時間，可以提交幾個可行方案供本人與課務端決定。心理專業服務需另查適用法規、證照、聘任與服務同意。若學生同時需要兩邊協助，先確認轉介窗口、可以提供的資料和回覆範圍。\n\n面試可以請對方提供無個資的職務流程或公開職缺。對課務方向，觀察成果是否為下一個可行決定，還是只有行政轉寄；對諮商方向，區分你可協作的排程與記錄，及由正式專業人員做的服務。若職缺強調跨處室，問接手後如何讀到最新版，何時不再追收，誰保管哪些檔案。這類安排影響日常工作與經驗累積，也能讓你更準確評估兩種工作。\n\n先查適用情境。《學生輔導法》及相關規定提供學校分級輔導及專業人員的制度背景；《心理師法》則要另核臨床或諮商心理師資格、執業及業務範圍。民間升學和職涯顧問的聘任可以看學歷或輔導經驗，但職稱不能直接表明心理師資格。面談可翻到職缺的日常服務和紀錄段，確認是課程諮詢、職涯探索、學校制度內的輔導或心理師執業。遇到諮商與其他服務並行的職缺，也確認主管、專業督導和個案相關資料的保管方式。\n\n看兩份資料是否各有版本、收件與回覆範圍。能說出自己的交件如何被下一位使用，比只寫協助輔導更具體。\n\n臺北醫學大學同一校區服務可對照兩種專業交件。生涯發展與就業服務組安排職涯探索、履歷健診和求職準備，學生輔導中心另設個別心理諮商。部分職涯顧問也有心理師資格，仍須確認他本次是受理職涯諮詢還是諮商。應徵時可問要交生涯選項、技能與後續求職行動，或是依專業要求管理諮商過程和紀錄。不同窗口的排約和資料分開查。",
      "roleAColumn": "校園與職涯引導",
      "roleBColumn": "心理諮商及心理支持",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "重點",
          "roleA": "讓學生看懂選項、校務要求、實習與職涯路徑。",
          "roleB": "依職務範圍提供專業服務、資源連接或行政安排。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "主要成果",
          "roleA": "確認資料來源的選課、升學或職涯討論摘要。",
          "roleB": "依實際權責留存的服務紀錄或最小必要轉介。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "查哪些資料",
          "roleA": "校系公告、學習歷程及學群或求職資訊。",
          "roleB": "獲同意提供的資料、服務規定和轉介方式。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "核准權",
          "roleA": "說明程序，正式異動依指定校務流程。",
          "roleB": "專業諮商和支持行政分工，紀錄按授權使用。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "職前準備",
          "roleA": "練習對照兩份校系公告或整理實習選項。",
          "roleB": "練習辨認授權與轉介。專業會談須另外核資格與督導。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "工時",
          "roleA": "查學期、實習及徵才活動的期程。",
          "roleB": "查預約時段、紀錄、督導和追蹤時間。",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "職涯切換",
          "roleA": "可沿用傾聽與轉介，另核諮商專業訓練。",
          "roleB": "可沿用會談與紀錄習慣，另熟悉校系或職涯服務資訊。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "同一位學生要加退選，也想約晤談",
      "summary": "紙上情境只討論決策窗口與資料授權。",
      "triggerLabel": "有截止時間，只有部分聯絡資料可以交接：",
      "triggerBody": "學生需要查程序，同意轉送聯絡方式安排晤談。",
      "triggerCaveat": "課程異動和晤談由不同窗口處理，交接證據各自保存。",
      "rows": [
        {
          "stage": "回覆學校程序",
          "roleLabel": "生涯服務窗口",
          "tone": "roleA",
          "verifiedFacts": "校方公告列有加退選期限。",
          "openGaps": "還沒有提出正式申請。",
          "actionAndApproval": "提供期限和教務窗口，不先更動紀錄。"
        },
        {
          "stage": "依許可接收排程資料",
          "roleLabel": "心理支持窗口",
          "tone": "roleB",
          "verifiedFacts": "學生同意提供可聯絡資訊。",
          "openGaps": "其他學籍或晤談內容未經授權。",
          "actionAndApproval": "只依指定方式處理預約，服務紀錄另置於有權之處。"
        }
      ],
      "recoveryAcceptanceTitle": "接手時核對兩件事",
      "recoveryAcceptanceCriteria": "每條待辦有期限與窗口，並可查交接資訊是按哪段授權提供。",
      "defenseLayerNote": "預約確認不代表課程異動，也不需回傳晤談內容。"
    },
    "payAndCerts": {
      "title": "臺灣職類薪資與資格界線",
      "summary": "心理健康側可用合併職類參照，校園生涯側缺同口徑可比單職薪資。",
      "salaryHeading": "先查勞動部職類與產業表",
      "salaryBody": "勞動部職類別薪資調查表 3「社工師、心理專業人員」在 114 年 7 月平均經常性月薪為新臺幣 45,737 元，113 年平均全年薪資所得 64.9 萬元。表 18 醫療保健及社會工作服務業同職類為 45,716 元和 64.8 萬元。\n\n這是合併職類的薪資，兩張表的涵蓋範圍不一，也缺與校園生涯輔導或職涯顧問相同口徑的單職數字。兩職不可由表格相減。\n\n比較同縣市、同聘期的薪資或按次給付，納入課程活動、紀錄與督導所需時間。看職缺是安排轉介或具資格提供專業服務，再核責任是否影響職等與給付。",
      "certs": [
        {
          "name": "校園輔導工作分工",
          "officialScope": "《學生輔導法施行細則》第 4 條提供學校輔導工作分工的查核線索。",
          "workplaceBoundary": "校園輔導教師與大專職涯顧問的任用按學校與實際職務核對，不能套同一組條件。",
          "verificationTips": "比對徵聘公告、學校輔導室或職涯中心的工作項目。",
          "officialLinks": [
            {
              "label": "學生輔導法施行細則",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0070066",
              "note": "查輔導工作範圍。"
            }
          ]
        },
        {
          "name": "心理師資格與支持人員",
          "officialScope": "《心理師法》規範臨床心理師、諮商心理師的資格與執業。",
          "workplaceBoundary": "預約、接待與資源轉介屬機構可能分派的支持工作。核對專業諮商與紀錄責任，再確認職缺所需證書與執業條件。",
          "verificationTips": "詢問諮商由哪種專業資格者負責，支持人員可以查看哪些資料。",
          "officialLinks": [
            {
              "label": "心理師法",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0020098",
              "note": "查資格、執業與相關責任。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "向校系或機構問到能核對",
      "interviewChecklistQuestions": [
        {
          "label": "工作量",
          "question": "每學期活動、個別服務、聯繫與行政處理怎麼計時？"
        },
        {
          "label": "紀錄",
          "question": "何種資料屬預約用途，完整紀錄由誰依職務存取？"
        }
      ]
    },
    "checklist": {
      "title": "想做選項整理還是專業服務",
      "summary": "選一項作品與一個工作條件帶去面談。",
      "skillsHeading": "可準備的任務作品",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "把兩份資料寫成一條行動路線",
          "summary": "說明規定、日期、可詢問的人和仍要確認的事。",
          "interviewQuestions": [
            "校系有改版通知時，哪份才算正式？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "把授權和轉介寫成一張交接",
          "summary": "使用教學資料，示範只轉送需要的欄位。",
          "interviewQuestions": [
            "誰覆核安排，哪些紀錄不能由支持人員取得？"
          ]
        }
      ],
      "conditionsHeading": "核對工作安排",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "選課與就業活動時段",
          "summary": "考慮密集諮詢季和課外活動的安排。",
          "interviewQuestions": [
            "活動後的個別追蹤算在原職務嗎？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "安排晤談及紀錄",
          "summary": "核個別服務、行政窗口與專業督導有多少時間。",
          "interviewQuestions": [
            "專業紀錄由哪一位人員負責？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "轉介時哪個窗口可回報排程結果？"
      ],
      "crossTrackNote": "同樣在助人，有的職缺主要解讀學業或就業資訊，有的負責心理支持或諮商流程。",
      "offlinePrintHint": "帶一份紙上轉介樣例，標出資訊使用目的與核可傳遞範圍。"
    },
    "desktopExercise": {
      "sectionTitle": "五分鐘紙上試做：加退選時限和預約",
      "summary": "選校園端或排程端，只用教學資料回覆，不評估心理狀態。",
      "publicLinks": [
        {
          "label": "臺大教務處｜選課與退選規定",
          "href": "https://facultyhandbook.ntu.edu.tw/02-9-ImportantRegulations.html",
          "note": "第 17 條的加選方式由任課教師決定，部分由教務分發。題內時刻及核准路徑均為模擬。"
        },
        {
          "label": "臺大學生心理輔導中心｜諮商與學輔問答",
          "href": "https://scc_osa.ntu.edu.tw/tt",
          "note": "同校 Q3、Q9、Q10 可核預約及學輔分工；分享欄位、時間和授權以模擬題面為準。"
        }
      ],
      "factSummary": "教學表 C2：週三 16:00 為加退選截止。學生於 14:20 問程序，允許將聯絡電話與可約時段送心理支持排程窗口。\n\n學籍資料和晤談紀錄未同意分享。只有教務窗口可核准加退選。排程端可確認收到授權的聯絡資料。\n\n紙上收件卡分三欄：校務待辦、可提供的欄位、尚未確認的預約。先把收件和截止時間寫成同一時區，再計算兩者間隔。給教務端的紙只說要確認哪條辦理時限，由教務權責人決定。給預約端的紙只放本人同意提供的聯絡方式和偏好時段。不要填成績、會談內容或求助原因。偏好並不等於完成預約；兩份紀錄分開註明去向及尚未決定的事項。\n\n學業申請表留待辦、截止時間及承辦窗口。轉介單另外列當事人同意轉交的聯絡資料與回傳範圍。課程承辦及諮商接案都尚未回覆。請分開記狀態。",
      "taskA": {
        "title": "校園端說明",
        "instruction": "算餘時，列核准窗口、可轉資訊及兩端回覆狀態。"
      },
      "taskB": {
        "title": "排程端說明",
        "instruction": "算餘時，列核准窗口、可回覆或不可索取的資料及兩端回覆狀態。"
      },
      "rubricTitle": "自查三項",
      "rubricPassRule": "兩條共用及本軌一條都要符合。",
      "rubricItems": [
        "共用：用兩個時間算出距截止多久。",
        "共用：教務核准，只用獲授權資料，兩端狀態分開。",
        "校園：提供下一步辦理窗口及聯絡欄位。",
        "排程：僅確認收到兩項資料，其他紀錄保留在原單位。"
      ],
      "sampleAnswerA": "距 16:00 還有 1 小時 40 分鐘。加退選由教務窗口核准。排程端只收學生同意的電話與可約時段。題面未確認加退選已送件或核准，諮商預約也未確認。",
      "sampleAnswerB": "剩 1 小時 40 分鐘，核准權屬教務窗口。排程只接電話及可約時段，學籍及晤談紀錄留原單位。題面未確認加退選已送件或核准，諮商預約也未確認。",
      "publicLinksHeading": "升學與職涯任務：",
      "factSummaryHeading": "教學時限紀錄：",
      "sampleAnswerALabel": "校園端回覆範例：",
      "sampleAnswerBLabel": "排程端回覆範例：",
      "rubricHeading": "每軌自檢：共用項及本軌項",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "再比較一項校園或助人工作",
      "summary": "依下一次面談想確認的職務分工選工具。",
      "cards": [
        {
          "id": "compare",
          "badge": "找相鄰職務",
          "meta": "學生與服務",
          "tone": "neutral",
          "title": "換一組校園和助人工作比較",
          "description": "了解其他工作如何使用學業資訊、回覆轉介或承接專業服務。",
          "purposeHint": "還在考慮其他職務時參考",
          "ctaLabel": "查另一組學生服務職務",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "記錄問題",
          "meta": "面談準備",
          "tone": "neutral",
          "title": "寫下校務和服務的權限",
          "description": "把要問的服務、證照及紀錄範圍放在一張工作單。",
          "purposeHint": "適合拿去核徵聘資料",
          "ctaLabel": "整理學生服務面談問題",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "探索興趣",
          "meta": "何倫 60 題",
          "tone": "roleA",
          "title": "對照自己想做的協助工作",
          "description": "想想自己更喜歡解讀學校制度、整理職涯資訊或專業會談。",
          "purposeHint": "還不熟助人職務時使用",
          "ctaLabel": "探索學生支持活動",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "工作風格",
          "meta": "學期和預約節奏",
          "tone": "roleB",
          "title": "檢視和服務安排的搭配",
          "description": "對照學期高峰、個別晤談、文書及督導時間。",
          "purposeHint": "要評估工時條件時參考",
          "ctaLabel": "瞭解助人工作節奏",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看兩份職務檔案",
      "profileLinks": [
        {
          "label": "學校生涯輔導與職涯顧問資料",
          "href": "/zh-TW/career/jobs/educational-guidance-and-career-counselors-and-advisors"
        },
        {
          "label": "心理諮商與心理健康支持職務資料",
          "href": "/zh-TW/career/jobs/mental-health-counselors"
        }
      ]
    },
    "faqs": [
      {
        "id": "role",
        "question": "生涯輔導和心理諮商最大的差別在哪裡？",
        "answer": "生涯輔導整理選課、實習和職涯選擇，心理諮商涉及專業服務與紀錄。實際招募有時也含行政或轉介，應核工作分量和授權。"
      },
      {
        "id": "pay",
        "question": "心理專業職類薪資可以拿來估校園輔導待遇嗎？",
        "answer": "校園職缺先看聘期、敘薪和校務分工；諮商機構再拆本薪、論次給付、行政時數與督導費。校內可查個案轉介、升學資料查核及輔導紀錄是否列職等；諮商可看督導與授權範圍內的個案責任能否計入升等。只排時段或收表、沒有輔導或督導回饋，不宜當成同等資歷。用同縣市、同等級的保證金額與有薪時數計全年，再另列取消預約、交通和訓練費用。"
      },
      {
        "id": "qualification",
        "question": "心理健康支持工作都由心理師做嗎？",
        "answer": "是否需要心理師資格取決於實際服務。接待、排程及資源安排可以是支持職；提供專業心理諮商應依心理師法和機構分工核資格。"
      },
      {
        "id": "privacy",
        "question": "轉介心理支持時能分享整份校務資料嗎？",
        "answer": "依授權與實際用途提供必要資訊。排程不需要知道全部課程紀錄或晤談內容。"
      },
      {
        "id": "technology",
        "question": "線上排程能代替人判斷該怎麼轉介嗎？",
        "answer": "系統可以整理聯絡方式和時段，服務範圍與資料授權還是由人員依規則核對。"
      },
      {
        "id": "move",
        "question": "做職涯顧問可以轉專業諮商嗎？",
        "answer": "溝通、初步接洽及轉介經驗有幫助。專業諮商仍要核訓練、證照與執業條件。"
      },
      {
        "id": "career-transition-1",
        "question": "升學輔導談完以後，誰能決定改課或程序例外？",
        "answer": "學校輔導或生涯人員可以幫學生理解修課、科系、學程及生涯選項。申請系統開放日期、學籍規則及可適用對象，要回到教務、系所或公告指定窗口。提出替代方案不等於同意變更。學生如果同時有心理諮商需求，另一個工作線依服務情況核接案、轉介及相關紀錄。申請課程只需要回到能辦理學籍或選課的人，心理服務回覆則按同意範圍和機構分工辦理。看職缺時，先確認你每天要幫忙解讀什麼規則、會接什麼需求，遇到不在權限內的事項有誰可以支援。"
      },
      {
        "id": "career-transition-3",
        "question": "準備轉職作品時，哪些資料可以讓下一個單位看？",
        "answer": "用不含學生姓名或個案資料的演練，準備一頁選課或升學方案與一頁轉介紀錄。前一頁寫公告來源、適用條件、已了解的限制和學生需向哪個承辦確認。後一頁列同意範圍、接案方式和可回覆欄位；把已經通知、等待確認與正式受理拆成三個狀態。作品集可用公佈的辦理程序解釋你怎樣交接，不需要把學校或諮商機構的原始資料帶走。請面談方說出聘用後一開始會看的是制度理解、職涯對話、心理服務的專業資格或紀錄權限。\n\n先核服務對象、日常交件及評量指標。學校可能更重視學生持續就學或生涯規劃；其他機構也可能要求活動、計畫紀錄、個案安排，或著重招生和營運。不要從機構名稱猜實際工作量。把例行諮詢、收件、夜間支援、臨時轉介和資料整理由誰安排列出。再看個別職缺的聘期、固定工時、可用訓練及需自付的督導，最後對照職務能否開始練你想做的事情。有些看起來較有彈性的聘用條件，仍需核誰代理與是否有支薪準備時間。"
      }
    ],
    "sourceGroups": [
      {
        "id": "local",
        "title": "臺灣職類薪資原表",
        "links": [
          {
            "label": "表 3 工業及服務業心理專業合併職類",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "查社工師、心理專業人員列。"
          },
          {
            "label": "表 18 醫療保健及社會工作服務業",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435018.ods",
            "note": "行業別統計，與表 3 涵蓋範圍不同。"
          }
        ]
      },
      {
        "id": "roles",
        "title": "工作任務參考",
        "links": [
          {
            "label": "教育與職涯輔導工作內容",
            "href": "https://www.onetonline.org/link/summary/21-1012.00",
            "note": "工作任務參照，臺灣任用另核。"
          },
          {
            "label": "心理健康諮商工作內容",
            "href": "https://www.onetonline.org/link/summary/21-1014.00",
            "note": "任務範圍參照，資格按臺灣法規。"
          }
        ]
      },
      {
        "id": "tw-role-authority",
        "title": "臺灣資格與權責原文",
        "links": [
          {
            "label": "心理師法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=L0020098",
            "note": "第 13–19 條區分業務範圍、紀錄、轉介及個案同意。"
          }
        ]
      },
      {
        "id": "taiwan-assignment-scope",
        "title": "臺灣任用與服務範圍原文",
        "links": [
          {
            "label": "學生輔導法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=H0070058",
            "note": "核學校輔導、專業人員及適用範圍。"
          },
          {
            "label": "心理師法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=L0020098",
            "note": "核臨床及諮商心理師的資格、業務、執業及保密要求。"
          }
        ]
      },
      {
        "id": "same-market-paired-records",
        "title": "同市場雙職務原件",
        "links": [
          {
            "label": "臺北醫學大學職涯諮詢服務",
            "href": "https://osa.tmu.edu.tw/front/Information_Technology/Career_Anchors/Career_consultation_2026/pages.php?ID=4ee1aa02c33c22a99064b2199d1dbd947e2290edfdc4a84741e722778e3629558644990bb74360c3d00727b275f28815",
            "note": "可查職涯探索、履歷健診與顧問條件。"
          },
          {
            "label": "臺北醫學大學個別諮商服務",
            "href": "https://osa.tmu.edu.tw/front/Counseling/Counseling04/Counseling11/pages.php?ID=19fa9fbddd59c115c3259766b37e39222301e44ece91b33d29a787ba204afa1a",
            "note": "學生輔導中心的個別服務，分開心理師與另行申請的精神科會談。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "insurance-sales-agents-vs-securities-commodities-and-financial-services-sales-agents",
    "locale": "zh",
    "title": "保险销售从业人员 vs 证券、商品与金融服务销售代理：面谈问清卖什么、能做哪一步",
    "description": "把保障说明、开户资料、产品权限和交易指令分开看，弄清两条金融销售路径的收入和从业登记。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "客户想给设备买保险，同时提出证券业务请求。保险销售侧解释保障、除外责任及资料要求。证券侧先核客户材料、对应产品和人员权限，需授权的事项交合规流程。喜欢长期跟保障与续期，可以看保险销售；想处理金融产品说明、账户和交易权限，可以看证券等金融服务销售。",
      "roleA": {
        "badgeTitle": "保险销售从业人员",
        "riasecLabel": "霍兰德 前三维 ECS",
        "aliases": "保险销售、保险业务",
        "keywords": "保障需求、责任条款、投保与续期"
      },
      "roleB": {
        "badgeTitle": "证券、商品与金融服务销售代理",
        "riasecLabel": "霍兰德 前三维 ECS · 档案码 EC",
        "aliases": "证券及相关金融服务销售",
        "keywords": "账户资料、产品权限、流程与客户沟通"
      },
      "interviewBoundaryTitle": "面谈问清卖什么、能做哪一步",
      "interviewBoundaryQuestions": [
        "降费或改合同说明由谁核，销售是否负责续期服务？",
        "哪些开户、推介或交易相关动作需要另行授权？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 ECS 与 EC。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "同一位客户，两条独立的处理路径",
      "summary": "共享授权信息之前先确认业务类型和责任范围。",
      "ariaLabel": "保障端和证券端交换受理状态，各自保留业务授权和材料",
      "leftZoneTitle": "保险解释保障并留存记录",
      "leftSteps": [
        {
          "title": "识别保障目标",
          "detail": "核客户拟保障的对象及适用险种。"
        },
        {
          "title": "说明条款",
          "detail": "把保障、保费、责任限制和仍需补交的资料写清。"
        },
        {
          "title": "跟进投保",
          "detail": "保留客户沟通和送核保状况。"
        }
      ],
      "centerZoneTitle": "按业务类型移交",
      "upperBridge": {
        "title": "反馈下一步",
        "line1": "记录哪边需补件或由有权人员接手。",
        "line2": "不提前承诺保险生效或交易完成。"
      },
      "lowerBridge": {
        "title": "转给有权限的窗口",
        "line1": "只交与转介有关且可传递的必要信息。",
        "line2": "保险登记与证券活动授权分别核。"
      },
      "rightZoneTitle": "证券服务先核人员与权限",
      "rightSteps": [
        {
          "title": "查请求类型",
          "detail": "区分一般产品信息、开户受理及与交易有关的指令。"
        },
        {
          "title": "查证明和权限",
          "detail": "核接件范围、待确认材料与人员授权。"
        },
        {
          "title": "记录送办或转介",
          "detail": "把超出当前角色条件的事项交有权人处理。"
        }
      ]
    },
    "matrix": {
      "title": "谁对哪一类客户交付负责",
      "summary": "展开末三行，看训练、工作量和转岗。\n\n客户提供预算和家庭需求时，可做需求记录和安排后续确认。保险端还要核具体合同条款、告知及承保主体；证券服务侧要先知道客户接触的是什么业务，再区分公开介绍、受托办理和需另有授权的指令。若客户改口说不接受原方案，值得留下版本、时间与未办事项，不能把已进行了沟通当成已同意或已生效。\n\n接到招聘广告时，先问机构实际做哪些业务，客户线索、资料复核、续期服务、订单回执分别是谁处理。仅整理候选名单与承担成交后持续服务，对积累能力的影响不同。在一张保底与条件给付对照表中，分别标记会导致延付或退回的情境，再核所有权和复核。以去除身份与账户细节的演示文件展示你的判断。\n\n“稳妥”可能表示希望覆盖一次损失，也可能表示不愿承担资本价格波动。保险销售先确认客户希望获得哪种保障、现有保险、条款与可能除外责任。证券或其他金融产品销售要先确认服务业务类型、收益与亏损可能、费用结构及处理权限。进了银行、券商或保险渠道，也不能只靠公司类型判断某个员工有权做什么。看实际授权商品、工作岗位及负责复核的人。保险产品有合同利益、保障期间和适用条件，投资产品关心净收益、波动和何时可以退出，资料自然不能混成一张仅显示收益率的表。\n\n若工作含续期服务，作品可说明何时必须回到书面保单、交易授权或批准记录，不能靠旧笔记核生效。",
      "roleAColumn": "保险保障与续期",
      "roleBColumn": "证券及相关金融服务",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "主要成果",
          "roleA": "保障说明、投保资料与续期跟进记录。",
          "roleB": "产品或账户沟通、授权内的业务记录与待转事项。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "关键依据",
          "roleA": "责任条款、客户说明、保险机构授权。",
          "roleB": "产品适用范围、开户材料、人员与机构权限。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "需要补证的情况",
          "roleA": "身份、用途或材料没核实，先留待办。",
          "roleB": "资料冲突、权限待核或规定信息缺失，留痕并送复核。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "权限",
          "roleA": "销售解释范围与保险合同的承保决定分开。",
          "roleB": "客户表达兴趣与有权受理开立或交易请求分开。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "准备",
          "roleA": "核可销售险种、机构登记与培训。",
          "roleB": "核业务类型、专业能力和人员登记范围。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "工作节奏",
          "roleA": "问首次投保、续期、售后由谁负责。",
          "roleB": "问客户沟通、资料补证及流程复核的占比。",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "转岗",
          "roleA": "可用客户沟通能力，另补证券业务规则。",
          "roleB": "可用授权与资料记录习惯，另补保障条款和销售要求。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "一通来电同时提出保障和证券请求",
      "summary": "纸面场景示范把询问与有权受理分开记录。",
      "triggerLabel": "保险可答，证券权限待核：",
      "triggerBody": "客户问保障条款，同时提出一笔证券相关办理要求。",
      "triggerCaveat": "对每项标注受理范围和接收人，不能从一边的授权推到另一边。",
      "rows": [
        {
          "stage": "答险种范围内的问题",
          "roleLabel": "保险销售侧",
          "tone": "roleA",
          "verifiedFacts": "当前人员可解释该险种的标准条款。",
          "openGaps": "具体合同还没完成核保。",
          "actionAndApproval": "说明已知条款与需另核的部分，不提前承诺承保。"
        },
        {
          "stage": "把业务请求移交",
          "roleLabel": "证券服务侧",
          "tone": "roleB",
          "verifiedFacts": "请求已留痕，人员权限状态尚未核定。",
          "openGaps": "是否可本人处理仍待确认。",
          "actionAndApproval": "转有权窗口，保留转介原因。"
        }
      ],
      "recoveryAcceptanceTitle": "检查转介记录能否追溯",
      "recoveryAcceptanceCriteria": "记录客户请求、当前权限、后续接手人及未决项。",
      "defenseLayerNote": "业务登记、申请受理与最终办理分别确认。"
    },
    "payAndCerts": {
      "title": "金融业工资背景和销售权限",
      "summary": "金融业只有一套行业表可以参照，岗位待遇看合同、渠道与获准工作。",
      "salaryHeading": "2025 年城镇单位金融业年平均工资",
      "salaryBody": "国家统计局 2025 年城镇单位工资表 2、表 5 显示，金融业城镇非私营单位就业人员税前年均工资为 211,164 元，城镇私营单位 140,451 元。两岗同引金融业行业数据，不能计算岗位差。\n\n比较同城市、同职级和同期间的固定薪与业绩提成，核触发、结算和撤单处理。\n\n还要辨明是只找客户线索，还是做保障、续期、产品说明或受监管业务。责任与职级、绩效挂钩的方式应查书面条件。 发生退回或客户转交时，账面提成和实收不是同一阶段。签约前查保障期、培训是否计薪和续年归属，沟通中要请对方指出写在哪份条款。",
      "certs": [
        {
          "name": "保险销售执业登记",
          "officialScope": "《保险销售行为管理办法》涉及保险销售人员的执业登记及销售规范。",
          "workplaceBoundary": "机构办理适用登记，实际能说明和销售的产品按机构授权核。",
          "verificationTips": "同时核实际用工单位、登记与险种范围。",
          "officialLinks": [
            {
              "label": "保险销售行为管理办法公开文本",
              "href": "https://sft.hubei.gov.cn/sfxz/ztzl/pfyfzlzdgz/zgbj/202312/t20231204_4986314.shtml",
              "note": "看保险销售从业人员和机构责任。"
            }
          ]
        },
        {
          "name": "证券岗位登记",
          "officialScope": "中国证券业协会有关从业人员规则要求按具体证券业务核专业条件与登记。",
          "workplaceBoundary": "不同证券职责与商品、期货相关业务的条件可以不同。不能用保险登记替代。",
          "verificationTips": "问招聘或合规部门，岗位对应哪类登记及有效权限。",
          "officialLinks": [
            {
              "label": "证券业协会从业人员管理规则",
              "href": "https://www.sac.net.cn/flfg/zlgz/202205/t20220531_41079.html",
              "note": "核证券岗位业务条件和登记。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "拆开待遇和工作内容",
      "interviewChecklistQuestions": [
        {
          "label": "绩效",
          "question": "提成、续期业绩和撤单分别怎样进入考核？"
        },
        {
          "label": "授权",
          "question": "哪几项只能转给负责登记的岗位，谁留存授权证明？"
        }
      ]
    },
    "checklist": {
      "title": "想解释保障条款还是核产品授权",
      "summary": "各选一项可展示的能力和一个要问的工作条件。",
      "skillsHeading": "准备一段客户沟通",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "说清一条除外责任",
          "summary": "示范如何回答并记录客户仍需确认什么。",
          "interviewQuestions": [
            "销售是否要负责后续的续期跟进？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "标注哪个请求要移交",
          "summary": "用教学个案写身份、适用产品和转介理由。",
          "interviewQuestions": [
            "权限待核期间，允许本人接触哪些客户事项？"
          ]
        }
      ],
      "conditionsHeading": "看实际工作安排",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "新客与续期",
          "summary": "查服务跟进是否包含在职责内。",
          "interviewQuestions": [
            "新单和续期的业绩分别怎样认定？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "销售和合规时间",
          "summary": "考虑资料核验和流程复核的工作量。",
          "interviewQuestions": [
            "客户请求需要转介时如何保留状态？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "客户只想了解产品与明确提出交易请求分别如何留痕？"
      ],
      "crossTrackNote": "沟通能力可以复用，产品范围和受理权限必须走各自流程。",
      "offlinePrintHint": "拿一段不含真实客户信息的示例，圈出你有权做与需移交的事项。"
    },
    "desktopExercise": {
      "sectionTitle": "五分钟纸面试做：一通电话四项请求",
      "summary": "任选一轨，只判文件的交接责任，不推荐产品或处理真实交易。",
      "publicLinks": [
        {
          "label": "《证券公司监督管理条例》原文",
          "href": "https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/bgt/art/2023/art_880e4c46bcbb42e28558923804514160.html",
          "note": "第 38 条明确受托证券经纪人的服务范围和不得代办事项。"
        }
      ],
      "factSummary": "教学清单 F6：P1 是问标准条款，保险岗可解释；P2 要确认承保，只有保险审核人可批。S1 是交易办理请求，交持牌证券公司的业务受理流程。受托证券经纪人不能代办认购或交易；S2 是预约一般回电，协调人可安排。\n\n两边可记录，不得代另一岗作出决定。\n\n纸面练习把「可以回复」和「有权办成」分成两栏，逐条核请求编号。对获准解释的事项，说明能提供哪种资料；对待授权事项，写希望收到什么确认、由谁给、未交回之前保持何状态。同一个人的一般回电请求与交易请求仍留作两个编号。可以记预约时间，不能把约到电话当成客户确认交易或人员取得权限。转交单写收件人和复核条件，不代写签字，不建议任何产品。\n\n两份说明的收件栏分别写客户现有资料和还要确认的项目。资料未齐的建议格先留空。请附上由谁补材料、由谁审核，并注明客户只问价和正式委托是两个状态。",
      "taskA": {
        "title": "保险侧回执",
        "instruction": "点算需移交请求，写 P1 与 P2 的处理区别、S1 接收人。"
      },
      "taskB": {
        "title": "证券侧回执",
        "instruction": "点算需移交请求，写 S1 与 S2 的范围及 P2 接收人。"
      },
      "rubricTitle": "检查共用项和本轨项",
      "rubricPassRule": "两项共用加一项所选路线。",
      "rubricItems": [
        "共用：数出需移交的请求。",
        "共用：写保险审核人与持牌证券公司的受理流程。",
        "保险：可答条款，但不能确认承保。",
        "证券：区分交易与一般回电预约。"
      ],
      "sampleAnswerA": "需移交两项：P2 交保险审核人，S1 交持牌证券公司的受理流程。P1 可解释本险种标准条款，但本岗不能确认承保。",
      "sampleAnswerB": "两项移交为 P2、S1，分别交保险审核人和持牌证券公司的受理流程。受托证券经纪人不能代办。一般回电 S2 可由协调人安排。",
      "publicLinksHeading": "职业任务资料：",
      "factSummaryHeading": "客户请求清单：",
      "sampleAnswerALabel": "保险回执示例：",
      "sampleAnswerBLabel": "证券回执示例：",
      "rubricHeading": "每轨自检：共用项和本轨项",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "比较另一种金融客户工作",
      "summary": "按许可、收入或想做的活动选一项。",
      "cards": [
        {
          "id": "compare",
          "badge": "扩展比较",
          "meta": "其他业务方向",
          "tone": "neutral",
          "title": "再看一个金融销售岗位",
          "description": "比较客户需求、产品解释与权限分别怎么处理。",
          "purposeHint": "也在想第三条路径时用",
          "ctaLabel": "寻找相邻金融客户岗位",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "面谈工作单",
          "meta": "记录业务范围",
          "tone": "neutral",
          "title": "写下提成和登记的问题",
          "description": "把能做哪些活动、谁复核和何时计薪列出来。",
          "purposeHint": "用于对照机构报价",
          "ctaLabel": "保存金融销售授权问题",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "兴趣探索",
          "meta": "霍兰德 60 题",
          "tone": "roleA",
          "title": "比较更喜欢条款还是产品服务",
          "description": "回想哪些沟通和资料任务更能投入。",
          "purposeHint": "尚未选方向时参考",
          "ctaLabel": "探索金融沟通偏好",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "工作方式",
          "meta": "销售时段",
          "tone": "roleB",
          "title": "查看和工作节奏的匹配",
          "description": "对照续期、开户和合规复核占用的时间。",
          "purposeHint": "用于比较实际岗位",
          "ctaLabel": "探索销售流程工作方式",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看两个职业档案",
      "profileLinks": [
        {
          "label": "保险销售从业人员岗位档案",
          "href": "/zh/career/jobs/insurance-sales-agents"
        },
        {
          "label": "证券商品金融服务销售档案",
          "href": "/zh/career/jobs/securities-commodities-and-financial-services-sales-agents"
        }
      ]
    },
    "faqs": [
      {
        "id": "difference",
        "question": "两份岗位都写金融销售，怎么分？",
        "answer": "先看产品和责任。保险销售从保障需求、保费和条款开始，证券服务更重产品范围、账户和交易权限。以实际授权核工作。"
      },
      {
        "id": "pay",
        "question": "哪边更适合追求稳定工资？",
        "answer": "稳定性来自合同条款，不能从行业年平均工资直接推出。两份报价各列保底底薪、佣金计算基数、预支或递延、撤单追回及证照培训费用。保险端看续保服务和合规交付是否用于定级；证券端看登记后的实际权限、复核责任和客户分配。若职位只筛线索却按成交付费，又不能掌握解释、交接和复核，技能积累和收入可能都受限制。同城同级用保底月数算全年，再按不同成交与追回情境试算，不把最高提成当保证收入。 证券经纪业务从业人员的薪酬不得与新开户数量或客户交易量简单直接挂钩，核对合规性、服务适当性及投诉等考核条款。"
      },
      {
        "id": "entry",
        "question": "保险登记和证券登记可以通用吗？",
        "answer": "不同产品和机构适用的登记、资格与工作边界需要各自核对。先根据产品及职责查用人方要求。"
      },
      {
        "id": "authorization",
        "question": "可以从客户同意沟通推断可以交易吗？",
        "answer": "不能。说明、受理和交易授权分开。记录权限条件，超出范围交指定人员。"
      },
      {
        "id": "software",
        "question": "系统能否替人员处理授权待核的申请？",
        "answer": "系统可记录状态与提醒缺项。人员仍需按合规流程确认权限及材料后处理。"
      },
      {
        "id": "move",
        "question": "想转证券服务，保险经验有什么用？",
        "answer": "客户说明和记录经验能用，另补产品、业务合规和适用登记。\n\n用一份没有真实客户身份的业务演练，把客户需求、支持它的材料、尚缺文件和谁能审核列成三页。保险侧挑一个保单范围或常见误解，列你如何核对条款、把没把握的留给核保或主管。金融产品侧列费用、风险和利益关系说明，看哪个环节需要客户确认或其他岗复核。事后让下一位同事试着读你的记录，判断目前只是资料说明，还是已经代表机构进行合规审查。不要展示组织内部未授权的客户档案，也不应将所有成交归为个人可以独立办理。"
      },
      {
        "id": "career-transition-2",
        "question": "销售员能只凭一张许可或考试成绩开展两类业务吗？",
        "answer": "应把考试、任职、登记、机构业务和具体操作权限分开查。先问职位签约在哪家主体，主管单位允许它开展什么业务，再看入职是否要求行业测试、人员登记或书面委托。如果材料涉及解释保险权利，核其正式合同及机构的业务范围；涉及证券开户或产品介绍，核机构分工及合规审核。参加过某门培训说明学过对应内容，不等于能接任何客户，也不等于有权处理客户资产。面谈请对方说明新人在完成登记以前能参与哪些准备工作、什么步骤只能由已授权人员完成。"
      },
      {
        "id": "career-transition-3",
        "question": "佣金稳定性为什么不只看报价高低？",
        "answer": "先列每类给付的触发条件。可以区分基本工资、达标奖金、介绍或服务费用以及退回、撤单或后续维护带来的调整。保险有客户保障续期和联系服务，证券服务还可能对应长期账户维护或业绩目标；实际分法由聘用与监管条件决定。拿到聘书先问什么属于保底、何时才提前计提、退回或分期怎么处理。对比时以同时间覆盖的收入，另算自己需承担的开发、拜访、培训和合规时间。选择行业不能用某个最高单笔奖励替代全年。有些职位说明的“个人负责销售”，也可能有不同的平台开户、续期和客户归属安排。"
      }
    ],
    "sourceGroups": [
      {
        "id": "roles",
        "title": "两种金融销售任务",
        "links": [
          {
            "label": "保险销售职业任务范围",
            "href": "https://www.onetonline.org/link/summary/41-3021.00#Tasks",
            "note": "看保障说明及投保跟进。"
          },
          {
            "label": "证券及金融产品销售任务范围",
            "href": "https://www.onetonline.org/link/summary/41-3031.00#Tasks",
            "note": "看产品、客户和业务记录工作。"
          }
        ]
      },
      {
        "id": "wages",
        "title": "大陆金融业工资参照",
        "links": [
          {
            "label": "国家统计局金融业年均工资表",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "表 2、表 5 是行业及单位所有制口径。"
          }
        ]
      },
      {
        "id": "china-insurance-securities-examples",
        "title": "国内招聘及证券业务边界",
        "links": [
          {
            "label": "《证券公司监督管理条例》原文",
            "href": "https://www.samr.gov.cn/zw/zfxxgk/fdzdgknr/bgt/art/2023/art_880e4c46bcbb42e28558923804514160.html",
            "note": "第 38 条明确受托证券经纪人的服务范围和不得代办事项。"
          },
          {
            "label": "证监会｜证券经纪业务管理办法",
            "href": "https://neris.csrc.gov.cn/falvfagui/rdqsHeader/mainbody?body=%E7%A6%BB%E5%B2%97&navbarId=3&secFutrsLawId=c285dc2210a044e0a79b9dcbbfffb062",
            "note": "核对从业薪酬与合规、适当性及投诉的关联，以及开户量和交易量的限制。"
          },
          {
            "label": "平安浙江｜代理招募公告",
            "href": "https://www.career.zju.edu.cn/jyxt/sczp/zpztgl/ckZpgwXq.zf?zpxxbh=59FFF236861DE47EE0653A68DD0E9B18",
            "note": "具名样本说明代理身份和有条件佣金津贴。"
          },
          {
            "label": "中信证券上海｜校招公告",
            "href": "https://career.nankai.edu.cn/correcruit/content/id/118835.html",
            "note": "具名样本分列开发、销售和考试优先。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "insurance-sales-agents-vs-securities-commodities-and-financial-services-sales-agents",
    "locale": "en",
    "title": "Insurance Agent vs. Securities Sales Agent: Which Conversation Can You Have?",
    "description": "Compare coverage and renewal work with securities and financial services sales, including pay scope, firm sponsorship and authority.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "A customer wants to protect a business asset and also asks to place a securities order. The insurance agent can explain products and exclusions within the licensed line. The securities desk checks whether the person and firm are authorized for the requested activity. Choose insurance if you want to work on coverage applications and renewals. Choose securities or financial services if you want to work under product-specific registration and transaction controls.",
      "roleA": {
        "badgeTitle": "Insurance Sales Agents",
        "riasecLabel": "Holland top 3 ECS",
        "aliases": "Insurance agent",
        "keywords": "Coverage, exclusions, applications and renewals"
      },
      "roleB": {
        "badgeTitle": "Securities, Commodities, and Financial Services Sales Agents",
        "riasecLabel": "Holland top 3 ECS · profile code EC",
        "aliases": "Securities representative, financial services sales agent",
        "keywords": "Product scope, registration, account and order records"
      },
      "interviewBoundaryTitle": "Ask where customer access becomes authorization",
      "interviewBoundaryQuestions": [
        "Does the insurance role serve one carrier, multiple carriers or one line only?",
        "Which client conversations and order activities are permitted while firm registration is pending?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report ECS and EC. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "A customer request becomes two separate files",
      "summary": "The explanation, application and any transaction each leave evidence about scope.",
      "ariaLabel": "Insurance and securities teams exchange routing information without passing authority",
      "leftZoneTitle": "Explain insurance coverage",
      "leftSteps": [
        {
          "title": "Confirm the requested protection",
          "detail": "Record what needs coverage and which line the appointment supports."
        },
        {
          "title": "Compare terms in scope",
          "detail": "Explain relevant exclusions and key conditions, then collect permitted details."
        },
        {
          "title": "Route the application",
          "detail": "Track carrier submission and distinguish it from a binding decision."
        }
      ],
      "centerZoneTitle": "Transfer only the information needed",
      "upperBridge": {
        "title": "Return the processing state",
        "line1": "Say whether the authorized desk accepted or needs more information.",
        "line2": "Do not describe a pending status as completed."
      },
      "lowerBridge": {
        "title": "Send a scoped referral",
        "line1": "Record the customer’s request and agreed handoff contact.",
        "line2": "Keep policy and order permissions separate."
      },
      "rightZoneTitle": "Check securities activity scope",
      "rightSteps": [
        {
          "title": "Read the role status",
          "detail": "Confirm firm registration and whether the requested activity is assigned."
        },
        {
          "title": "Record the customer request",
          "detail": "Distinguish an information request from an instruction to execute."
        },
        {
          "title": "Send to an authorized person",
          "detail": "Respect the firm's scope and document the next owner."
        }
      ]
    },
    "matrix": {
      "title": "Compare before choosing a sales channel",
      "summary": "Open three more rows for preparation, workflow and transition.\n\nAt the first meeting, identify which product and provider are involved, then match the conversation to the authorized workflow. An insurance prospect may ask whether a change would affect coverage and when it would begin. A securities client may ask about a current order or permissions for the account. Treat the version and status of each document as part of the answer. An appointment, signed disclosure and completed transaction are distinct milestones, so a sales record should let someone else tell which one has occurred.\n\nCompare positions by following the work after the first contact. A producer role can offer practice explaining terms, preparing an application and supporting renewals. A financial services role can give exposure to documenting instructions and handoffs. Ask how responsibilities are split before deciding that a more prestigious title or exam leads to broader authorization. Experience organizing records is portable. A written comparison is more useful when it names what staff are allowed to do, how they obtain supervision, and what triggers the actual payment of any contingent compensation.\n\nStart by listening to what risk the person wishes to address. Insurance can provide specified coverage with conditions, limits and premiums. A securities conversation may be about account type, fees, market exposure, liquidity and the professional acting on the customer’s behalf. Both can require a clear explanation, but the written materials serve different decisions. The insurer’s approved disclosures and policy language describe insurance terms. A relationship summary explains financial services and how the firm is compensated in covered relationships. Compare a workplace by asking which product conversations you are authorized to handle and which questions belong with another representative. A short verbal promise does not replace the applicable disclosure or policy.",
      "roleAColumn": "Insurance coverage and renewals",
      "roleBColumn": "Securities and financial products",
      "expandButtonLabel": "Show 3 more: Preparation, Work cycle, Switching paths",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "Primary task",
          "roleA": "Match a coverage request with available insurance products.",
          "roleB": "Explain financial products and handle authorized client activities.",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "Deliverable",
          "roleA": "Coverage discussion, application and follow-up record.",
          "roleB": "Registered activity or account record, or referral for an authorized decision.",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "Key constraints",
          "roleA": "License by state and line; carrier appointment and permitted scope.",
          "roleB": "Firm status, examination requirements, product and activity authorization.",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "Open item",
          "roleA": "An application or quote does not establish that coverage is in force.",
          "roleB": "Passing one exam does not make a registration active or authorize an order.",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "Preparation",
          "roleA": "Check the line, state requirements and the employer's training model.",
          "roleB": "Check the specific registration and whether the firm will sponsor the representative exam.",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "Work cycle",
          "roleA": "Ask how new applications, renewals and follow-up are assigned.",
          "roleB": "Ask how client conversations, documentation and order controls share time.",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "Switching paths",
          "roleA": "Evidence-based customer communication transfers, but licensure is distinct.",
          "roleB": "Record discipline transfers; learn coverage and carrier rules.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "Two product requests arrive in one call",
      "summary": "A tabletop case asks what can proceed when one authorization is not ready.",
      "triggerLabel": "One desk is allowed to explain terms; another must wait: ",
      "triggerBody": "The registration list shows a pending securities record.",
      "triggerCaveat": "An exam completion entry is separate from an active registration.",
      "rows": [
        {
          "stage": "Document coverage questions",
          "roleLabel": "Insurance service",
          "tone": "roleA",
          "verifiedFacts": "The insurance staff member is assigned the relevant product line in the scenario.",
          "openGaps": "A complete application and carrier decision have not been recorded.",
          "actionAndApproval": "Explain in-scope policy terms without implying immediate coverage."
        },
        {
          "stage": "Refer a pending request",
          "roleLabel": "Securities desk",
          "tone": "roleB",
          "verifiedFacts": "The firm shows the representative's status as pending.",
          "openGaps": "The trainee cannot handle the order.",
          "actionAndApproval": "Send the request to authorized staff and preserve the reason for referral."
        }
      ],
      "recoveryAcceptanceTitle": "What a supervisor can review",
      "recoveryAcceptanceCriteria": "Record the request, current authority, referral and no promise of binding or execution.",
      "defenseLayerNote": "A customer relationship does not move authority from one firm activity to another."
    },
    "payAndCerts": {
      "title": "May 2025 employee pay and registration scope",
      "summary": "Separate national employee medians can be compared. Variable compensation and authority require a closer look.",
      "salaryHeading": "U.S. national annual wage medians",
      "salaryBody": "In May 2025 BLS OEWS, insurance sales agents (41-3021) had a national annual wage median of $62,280, and securities, commodities and financial services sales agents (41-3031) had $78,660. The difference is $16,380. In order from the 10th to the 90th percentile (10th, 25th, 50th, 75th, 90th), the May 2025 national annual rows are Insurance sales: $37,330, $46,870, $62,280, $96,950, $138,140; and Securities, commodities and financial services sales: $48,040, $56,540, $78,660, $129,950, $212,880.\n\nOEWS reports pay in U.S. dollars for covered wage-and-salary jobs and excludes self-employment. New York's $168,340 is a state median for the securities sales occupation only. It cannot stand in for an insurance estimate from the same state.\n\nWhen comparing equivalent grades and locations, split guaranteed pay, commissions and vesting or reversal terms. Check whether the work is lead generation, quoting and renewal, or regulated account and order activity, and what the offer pays for each. A better distribution figure does not settle the trade-off between dependable base and earnings subject to sales terms. Compare an early period with no variable payments against a period with a normal schedule and documented eligibility. Ask whether commissions are credited at sale, after payment clears, on renewal or another employer-defined event. Check whether training time, licensing exams and supervision are part of paid work. A recoverable draw affects later cash, so keep it distinct from base. Treat national OEWS figures as an employee wage reference and evaluate independent contractor obligations separately, including expenses required to stay active and permitted to serve customers.",
      "certs": [
        {
          "name": "State insurance licensing",
          "officialScope": "BLS describes state licensing for insurance sales agents. California’s Department of Insurance publishes its life-only and accident and health agent requirements; New York DFS publishes separate exam materials for its life, accident and health agents and brokers. Verify the line and state before treating an exam as authority.",
          "workplaceBoundary": "Verify the states, lines and scope relevant to the role. A license for one line does not grant securities authority.",
          "verificationTips": "Check the relevant state regulator and actual product assignment.",
          "officialLinks": [
            {
              "label": "BLS role and licensing discussion",
              "href": "https://www.bls.gov/ooh/sales/insurance-sales-agents.htm",
              "note": "See licensure and occupations."
            },
            {
              "label": "California Department of Insurance life and health agent licensing",
              "href": "https://www.insurance.ca.gov/0200-industry/0090-faq/lo-ahfaq.cfm",
              "note": "Qualifications and application guidance for California life-only and accident and health agents."
            },
            {
              "label": "New York DFS life, accident and health agent or broker exams",
              "href": "https://www.dfs.ny.gov/apps_and_licensing/insurance_education_providers/prelicensing/ec_top_loc/life_ah_brokers",
              "note": "New York examinations by license type. The producer’s actual authority also depends on the type and appointment or relationship where applicable."
            }
          ]
        },
        {
          "name": "General securities representative route",
          "officialScope": "FINRA lists SIE and Series 7 for the general securities representative route; representative exam eligibility requires sponsorship.",
          "workplaceBoundary": "A passed SIE alone does not let you begin registered representative activity. Confirm the firm's active authorization for the role.",
          "verificationTips": "Ask the firm to specify examinations, sponsorship, registration status and permitted duties.",
          "officialLinks": [
            {
              "label": "FINRA Series 7 qualification",
              "href": "https://www.finra.org/registration-exams-ce/qualification-exams/series7",
              "note": "Check exam and sponsored eligibility."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Ask what actually drives compensation",
      "interviewChecklistQuestions": [
        {
          "label": "Guaranteed amounts",
          "question": "Which amounts are fixed, and when are commissions credited or reversed?"
        },
        {
          "label": "Authorized activity",
          "question": "What products and activities would the role own after registration, and who supervises it before then?"
        }
      ]
    },
    "checklist": {
      "title": "Choose a work sample that demonstrates the boundary",
      "summary": "Show a customer interaction and state how you know it was within scope.",
      "skillsHeading": "Portfolio examples",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "Explain a policy without promising coverage",
          "summary": "Identify an exclusion and how to document the customer's follow-up.",
          "interviewQuestions": [
            "Who can bind coverage or approve an exception?"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "Route a request without authorization",
          "summary": "Identify which status would require an authorized referral.",
          "interviewQuestions": [
            "Who handles an order when the assigned representative is unavailable or not active?"
          ]
        }
      ],
      "conditionsHeading": "Work cadence",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "New business versus renewal",
          "summary": "Check how the carrier or agency divides those accounts.",
          "interviewQuestions": [
            "Does the position follow the same customer after the first application?"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "Sales versus recordkeeping",
          "summary": "Check time allocated to product communication and compliance review.",
          "interviewQuestions": [
            "Does the firm offer paid training and sponsorship?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "How is a client told that an activity still requires an authorized person?"
      ],
      "crossTrackNote": "Client communication transfers. Credentials and product permissions must be established separately.",
      "offlinePrintHint": "Bring an anonymized teaching example of a request, an explanation and an approved handoff."
    },
    "desktopExercise": {
      "sectionTitle": "Five-minute paper drill: match a request to authority",
      "summary": "Pick an office, using only the training sheet below. Do not recommend a product or execute a transaction.",
      "publicLinks": [
        {
          "label": "Insurance occupation tasks",
          "href": "https://www.onetonline.org/link/summary/41-3021.00#Tasks",
          "note": "Use the embedded sheet to do the exercise."
        }
      ],
      "factSummary": "Training sheet S5 has four requests. I1 asks for an explanation of a listed coverage exclusion; the desk has authority for that line. I2 asks for binding confirmation; only the carrier approver can bind. F1 asks for a securities order. F2 asks for a general callback.\n\nThe trainee's securities registration is pending. The coordinator may arrange a callback but must send order requests to the authorized representative.\n\nEach request is separate. A permitted explanation can be sent without approving the accompanying change. A callback means collecting a time to contact the person; it does not authorize the regulated action discussed in another request. List open items by their request code. For each handoff, record who receives the request and whose action is still required. The roles and permissions in the sheet apply only to this exercise. Name the follow-up owner clearly.\n\nKeep the approved disclosure, the intake list and the customer’s written decision in different fields.",
      "taskA": {
        "title": "Insurance service handoff",
        "instruction": "Count which requests must go to another authority for processing, explain the difference between I1 and I2, and name the order handoff."
      },
      "taskB": {
        "title": "Securities service handoff",
        "instruction": "Count which require transfer to an authorized party. Explain what can be done for F1 versus F2, and identify who handles I2."
      },
      "rubricTitle": "Check the file before sending it",
      "rubricPassRule": "Answer shared routing items and one relevant office condition.",
      "rubricItems": [
        "Both: count requests that need another authority to act.",
        "Both: name the carrier approver and the authorized representative.",
        "Insurance: preserve permission to explain I1 without promising to bind I2.",
        "Securities: keep F1 separate from the permitted scheduling callback."
      ],
      "sampleAnswerA": "Two requests need transfer: I2 to the carrier approver and F1 to the authorized representative. I1 can be explained within the insurance line. Binding cannot be confirmed by this desk.",
      "sampleAnswerB": "Transfer I2 to the carrier approver and F1 to the authorized representative, two requests. The trainee cannot handle F1 while pending. The coordinator can schedule the general F2 callback.",
      "publicLinksHeading": "Coverage role reference: ",
      "factSummaryHeading": "Product request sheet S5: ",
      "sampleAnswerALabel": "Insurance handoff example: ",
      "sampleAnswerBLabel": "Securities handoff example: ",
      "rubricHeading": "Check the insurance or securities service handoff",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "Explore risk, products and client work",
      "summary": "Choose what you still want to learn before applying.",
      "cards": [
        {
          "id": "compare",
          "badge": "Compare",
          "meta": "Other sales roles",
          "tone": "neutral",
          "title": "Compare another financial sales role",
          "description": "Work out who owns advice, documentation or customer follow-up.",
          "purposeHint": "For a related career search",
          "ctaLabel": "Find another financial sales comparison",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Notes",
          "meta": "Compensation and authority",
          "tone": "neutral",
          "title": "Save a product and registration question",
          "description": "Keep a note on permitted activities and how commissions are governed.",
          "purposeHint": "Before discussing an offer",
          "ctaLabel": "Record a sales authorization question",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Interest",
          "meta": "Holland 60 items",
          "tone": "roleA",
          "title": "Explore what client tasks appeal",
          "description": "Consider coverage explanations, product questions and record review.",
          "purposeHint": "When clarifying task fit",
          "ctaLabel": "Explore financial sales interests",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Work style",
          "meta": "Appointments and deadlines",
          "tone": "roleB",
          "title": "Assess the sales workflow that fits you",
          "description": "Think through renewals, deadlines and approval contacts.",
          "purposeHint": "When comparing work conditions",
          "ctaLabel": "Explore financial sales work style",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Individual sales occupation records",
      "profileLinks": [
        {
          "label": "Insurance sales agent occupational profile",
          "href": "/en/career/jobs/insurance-sales-agents"
        },
        {
          "label": "Securities and financial services sales profile",
          "href": "/en/career/jobs/securities-commodities-and-financial-services-sales-agents"
        }
      ]
    },
    "faqs": [
      {
        "id": "role",
        "question": "What is the clearest division between these sales roles?",
        "answer": "Insurance work centers on coverage, terms and applications. Securities sales concerns financial products and registered activities. Check the employer and what the employee may do.\n\nProduct choice also affects the records that a sales employee is trained to maintain. An insurance team may need renewal details, an approved quote and an application history. A securities team may need account disclosures and a record of which role communicated services, costs and risks. Compare how often the employer changes territories, products or team assignment, and what happens to related compensation. Clear written delegation helps show where support duties end and an authorized sales or service activity begins."
      },
      {
        "id": "pay",
        "question": "Does the higher national median guarantee a better offer?",
        "answer": "Compare the contract before the occupational median. List irrevocable guaranteed base pay, commission triggers, deferrals, cancellations and training costs separately. A recoverable draw is an advance that can reduce future cash; exclude it from guaranteed pay. For insurance check whether renewal service and file review count toward the next grade. In securities check what changes after registration and how supervised client responsibilities are credited. A job that only hands off leads, pays solely on someone else’s close and gives no review feedback can be a poor fit if you want regulated experience. Annualize guaranteed pay at the same grade and location, then show commissions under written volume and chargeback scenarios."
      },
      {
        "id": "exam",
        "question": "Does passing the SIE make a person an active representative?",
        "answer": "No. Verify the role-specific qualification, firm sponsorship and registration. Do not treat one exam result as authority to transact."
      },
      {
        "id": "technology",
        "question": "Can sales software approve a client action?",
        "answer": "It can route a case, flag registration or store a disclosure. The responsible person still needs to check authorization and comply with firm rules."
      },
      {
        "id": "move",
        "question": "What can an insurance seller take to a securities role?",
        "answer": "Client communication and records transfer. The person needs to learn the product, registration and transaction rules for the new role.\n\nBuild a training example around a question the customer might ask. On the insurance side, explain how you would locate the source wording for coverage and which condition needs clarification. On the investments side, identify where services, cost and potential conflicts would be explained and which register or firm policy shows who can complete the next step. Use only an invented situation and publicly available disclosure material. Label whether you are at general information, intake, authorized review or acceptance. A manager can learn how you communicate uncertainty, document the choice and hand a case to the correct person without seeing a transaction or any customer identifiers."
      },
      {
        "id": "workflow",
        "question": "What compensation question should I ask early?",
        "answer": "Ask what is guaranteed, which event triggers a commission, when it vests and what cancellation or reversal conditions apply."
      },
      {
        "id": "career-transition-2",
        "question": "What do I verify when a job posting says a license is preferred?",
        "answer": "Identify the business, jurisdiction and activities. A state insurance producer authorization and product line are different from qualifications relevant to securities registration. FINRA’s SIE can be taken as a step toward registration; passing it does not itself qualify someone to engage in securities business. Ask whether a firm expects you to start in a support role, what preparation is paid and when the registration or appointment must take effect. For a posting that spans several lines of business, ask the employer to show each assignment’s approval path. Verify the register and documentation for the work state and product, and avoid treating orientation, a training certificate or a title as general sales authority."
      },
      {
        "id": "career-transition-3",
        "question": "Which offer terms make producer or financial sales income more predictable?",
        "answer": "Start with guaranteed base, hours and territory. List each variable payment by what earns it, when it is paid and what changes after a cancellation, reassignment or reversal. For a commission plan, ask whether leads, renewals or existing accounts are provided, whether a draw is recoverable and how results are credited if two people work the same account. On another sheet, record the time spent on exams, continued training, travel and follow-up. Compare the same time period and count only the guaranteed portion as a baseline. A high commission percentage matters little if you are not eligible to offer the product, lack leads or cannot collect before repayment conditions apply."
      }
    ],
    "sourceGroups": [
      {
        "id": "work",
        "title": "Product roles and U.S. wage references",
        "links": [
          {
            "label": "Insurance sales duties",
            "href": "https://www.onetonline.org/link/summary/41-3021.00#Tasks",
            "note": "See applications, products and renewals."
          },
          {
            "label": "Securities sales duties",
            "href": "https://www.onetonline.org/link/summary/41-3031.00#Tasks",
            "note": "See the occupational activity profile."
          },
          {
            "label": "Insurance OEWS national wages",
            "href": "https://www.onetonline.org/link/localwages/41-3021.00",
            "note": "Use 2025 and the national median."
          },
          {
            "label": "Securities OEWS national and New York estimates",
            "href": "https://www.onetonline.org/link/localwages/41-3031.00?st=NY",
            "note": "Read national and state rows separately."
          }
        ]
      },
      {
        "id": "us-authorization-cases",
        "title": "U.S. securities registration and relationship disclosure",
        "links": [
          {
            "label": "FINRA on what a SIE pass does and does not establish",
            "href": "https://syndication.finra.org/content/new-finra-exam-open-doors-financial-industry",
            "note": "Distinguishes an entry exam from registration and representative qualification."
          },
          {
            "label": "SEC Form CRS relationship summary and instructions",
            "href": "https://www.sec.gov/about/forms/formcrs.pdf",
            "note": "Illustrates the firm’s disclosure document for covered retail relationships."
          }
        ]
      },
      {
        "id": "producer-scope-by-state",
        "title": "Insurance producer rules in California and New York",
        "links": [
          {
            "label": "California Department of Insurance life and health agent licensing",
            "href": "https://www.insurance.ca.gov/0200-industry/0090-faq/lo-ahfaq.cfm",
            "note": "Qualifications and application guidance for California life-only and accident and health agents."
          },
          {
            "label": "New York DFS life, accident and health agent or broker exams",
            "href": "https://www.dfs.ny.gov/apps_and_licensing/insurance_education_providers/prelicensing/ec_top_loc/life_ah_brokers",
            "note": "New York examinations by license type. The producer’s actual authority also depends on the type and appointment or relationship where applicable."
          }
        ]
      },
      {
        "id": "may25-national-pay-rows",
        "title": "National wage percentiles by published occupation",
        "links": [
          {
            "label": "Insurance sales",
            "href": "https://www.onetonline.org/link/localwages/41-3021.00",
            "note": "National annual amounts at five published percentiles. Read each occupational group at its stated coverage."
          },
          {
            "label": "Securities, commodities and financial services sales",
            "href": "https://www.onetonline.org/link/localwages/41-3031.00",
            "note": "National annual amounts at five published percentiles. Read each occupational group at its stated coverage."
          }
        ]
      }
    ]
  },
  {
    "pairId": "insurance-sales-agents-vs-securities-commodities-and-financial-services-sales-agents",
    "locale": "zh-TW",
    "title": "保險業務員 vs 證券期貨與金融服務業務員：招攬與登錄範圍怎麼分？",
    "description": "比較保險保障、承保送件、證券期貨開戶與交易權限，並看臺灣職類資料能說明哪種薪資。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "客戶想了解保障，也希望辦理證券和期貨業務。保險業務員說明保障與除外，理賠或承保的判斷另按所屬單位權責。證券期貨或金融服務業務員要先查機構和人員登錄，再看每項需求能由誰承辦。喜歡長期做保障與續期，可以看保險。想在不同金融產品與授權下服務客戶，可以看證券或期貨職缺。",
      "roleA": {
        "badgeTitle": "保險業務員",
        "riasecLabel": "何倫 前三維 ECS",
        "aliases": "保險業務、保險招攬人員",
        "keywords": "保障、保費、招攬紀錄"
      },
      "roleB": {
        "badgeTitle": "證券期貨與金融服務業務員",
        "riasecLabel": "何倫 前三維 ECS · 檔案碼 EC",
        "aliases": "證券業務員、期貨業務員",
        "keywords": "產品說明、客戶權限、業務登錄"
      },
      "interviewBoundaryTitle": "先確認負責產品與登錄範圍",
      "interviewBoundaryQuestions": [
        "保險職缺是招攬、續期服務還是內勤補件？",
        "同一業務員可否同時做證券和期貨，哪個機構辦理登錄？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 ECS 與 EC。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "把不同商品的要求分開受理",
      "summary": "共享聯絡資訊前，先確認目的、已獲同意的範圍及接手者。",
      "ariaLabel": "保險招攬與證券期貨服務各有資料、授權和後續窗口",
      "leftZoneTitle": "保險側說明保障",
      "leftSteps": [
        {
          "title": "查保障需求",
          "detail": "確認客戶要保障什麼，核對本次適用商品範圍。"
        },
        {
          "title": "說明約定",
          "detail": "交代保費、保障、主要除外條件及待補資料。"
        },
        {
          "title": "留存招攬與送件",
          "detail": "按機構流程提供文件，記下承保結果是否已確認。"
        }
      ],
      "centerZoneTitle": "分兩路轉接",
      "upperBridge": {
        "title": "回覆已處理或待核",
        "line1": "說明資料有沒有收到、下一步誰回覆。",
        "line2": "未經授權不完成承保或交易。"
      },
      "lowerBridge": {
        "title": "交指定人接手",
        "line1": "保留客戶的需求、可傳遞資訊及承辦人。",
        "line2": "不能用保險商品授權辦理其他交易。"
      },
      "rightZoneTitle": "證券期貨側確認角色",
      "rightSteps": [
        {
          "title": "確認請求屬性",
          "detail": "分開商品背景、開戶和指示成交等事項。"
        },
        {
          "title": "查登錄和客戶資料",
          "detail": "確認適用機構、人員資格、授權及待查資訊。"
        },
        {
          "title": "記錄處理或轉介",
          "detail": "將超出範圍的請求交有權窗口。"
        }
      ]
    },
    "matrix": {
      "title": "客戶講同一句話，後端工作不一樣",
      "summary": "可再看訓練、工作時間及轉換方向。\n\n接到客戶想調整安排時，先核對實際服務是保險契約、證券帳戶還是期貨委託，再查哪個職務可在系統做哪一種事。保險端可從保障條款、批註與保單生效紀錄核時點。證券端可查委託時間、帳戶授權和回覆。資料有出入時，應讓接手者辨識最新一份並知道哪些還不能執行。不要將已排面談、收到資料及收到客戶正式指示記成同一個狀態。\n\n職缺若寫培育金融顧問，請核實要操作哪一項業務、有無配合主管覆核，以及登錄或訓練前後所做的事情有何不同。準備面談可帶一份去識別的客戶問題整理與一份文件交接說明，重點是你的判斷能否幫接手的人決定下一步。計算待遇時單列可能延付或追回的項目，不把主管或別組才可達成的成交計入個人可保障的收入。\n\n保險先看保障的是什麼、對應的事故、有哪些限制及費用。把保單條款、保費及保障期間放在一起判讀。證券相關服務則先核客戶要使用哪類服務、商品價格變動、交易費及退出條件。兩邊都可能談風險，但保險責任是否成立要依契約和事實，投資標的價值是否變動要看商品與市場。應徵時不要光看都是金融通路，拿實際業務說明或工作範圍確認找你是做開發、說明、受理資料或協作。遇到客戶問超過現有授權的內容，應知道轉到哪一位權責人。",
      "roleAColumn": "保險招攬與服務",
      "roleBColumn": "證券期貨與金融服務",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "工作重心",
          "roleA": "解說保障、核收投保資料和追蹤續期。",
          "roleB": "核商品權限，處理允許的客戶詢問或業務活動。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "交件",
          "roleA": "招攬紀錄、需求說明及承保交接資料。",
          "roleB": "開戶或商品服務資料、授權與後續紀錄。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "常核的資料",
          "roleA": "險種、保障、保費、除外責任及投保資訊。",
          "roleB": "商品類型、機構與人員登錄及客戶授權。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "不能先承諾",
          "roleA": "保險承保結果另請有權角色確認。",
          "roleB": "人員登錄或授權未確認時，不可先經手受管制活動。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "準備",
          "roleA": "確認保險業務員資格、登錄及可招攬種類。",
          "roleB": "依證券或期貨的業務範圍核資格、登錄及訓練。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "工作安排",
          "roleA": "確認新客、續期和服務如何分配。",
          "roleB": "確認商品諮詢、開戶、客戶聯繫與文件覆核的工時。",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "轉職",
          "roleA": "客戶溝通和合規留存可沿用，須補金融產品及實際登錄。",
          "roleB": "原有業務紀錄可沿用，須補保障條款、招攬與承保程序。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "電話同時提出兩種金融需求",
      "summary": "用紙上訓練釐清請求在哪個窗口可以繼續。",
      "triggerLabel": "有人問保障，也要求操作證券業務：",
      "triggerBody": "保險側可說明指定商品，證券人員登錄狀態未確認。",
      "triggerCaveat": "分開記可回答、待查和須轉有權人員的請求。",
      "rows": [
        {
          "stage": "提供保險商品說明",
          "roleLabel": "保險窗口",
          "tone": "roleA",
          "verifiedFacts": "工作範圍內可解釋條款。",
          "openGaps": "是否承保尚未審定。",
          "actionAndApproval": "記錄說明與待補，不把報價當承保。"
        },
        {
          "stage": "處理轉接單",
          "roleLabel": "證券服務窗口",
          "tone": "roleB",
          "verifiedFacts": "客戶的請求已登記。",
          "openGaps": "未確認目前經辦人有權辦理。",
          "actionAndApproval": "保留紀錄，把請求交適當人員。"
        }
      ],
      "recoveryAcceptanceTitle": "主管可查的交接內容",
      "recoveryAcceptanceCriteria": "兩邊有獨立的商品、權限及回覆窗口，狀態可核對。",
      "defenseLayerNote": "獲准回電不等於可受理下單。"
    },
    "payAndCerts": {
      "title": "臺灣職類薪資與業務人員登錄",
      "summary": "目前只有保險側有同語可用的職類數字。",
      "salaryHeading": "表 3 與表 13 的保險職類資料",
      "salaryBody": "勞動部職類別薪資調查表 3 與表 13 引用的「保險代理人（含保險業務員）」均為 114 年 7 月平均經常性月薪新臺幣 64,711 元，113 年平均全年薪資所得 101.3 萬元。表 3 是各行業合計中依職類分列，表 13 限金融及保險業。\n\n同一輪的表 3 與金融及保險業表 13 亦列證券金融交易員及經紀人，114 年 7 月平均經常性薪資新臺幣 81,042 元，113 年平均全年薪資所得 153.8 萬元。範圍包括該職類的理財、承銷等工作，仍是全時受僱合併職類。兩組數值可以各自對照指定職類，不能代表所有證券、期貨、金融服務或接案職缺。\n\n比同縣市、職等及聘期的本薪、佣金和獎金觸發條件。確認是只聯繫客戶、負責續期，還是會經手具登錄要求的商品或交易。問清取消或換單對給付的影響。 把登錄前的受訓期間另計，再核先有底薪保障還是達成條件才給。若公司提供客源或通路，不要自行估入固定價值。先問相關費用或客戶移轉列在哪份給付辦法，再比較可取得的待遇。",
      "certs": [
        {
          "name": "保險業務員登錄",
          "officialScope": "《保險業務員管理規則》涉及資格及登錄。",
          "workplaceBoundary": "實際招攬範圍由所屬及登錄條件決定，不能用它涵蓋證券或期貨。",
          "verificationTips": "查看當次徵聘的機構、商品與登錄安排。",
          "officialLinks": [
            {
              "label": "保險業務員管理規則條文",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0390016",
              "note": "查資格與登錄。"
            }
          ]
        },
        {
          "name": "證券與期貨業務人員分流",
          "officialScope": "金管會分別有證券商及期貨商的負責人與業務人員管理規則。",
          "workplaceBoundary": "證券職務的登錄不當成期貨職務已完成。應按所屬機構、實際業務及人員權限核對。",
          "verificationTips": "請合規或招募單位說明適用資格、誰辦登錄及可承接哪些事項。",
          "officialLinks": [
            {
              "label": "證券商業務人員管理規則",
              "href": "https://law.fsc.gov.tw/LawContent.aspx?id=FL007030&media=print",
              "note": "查證券業務人員條件。"
            },
            {
              "label": "期貨商業務員管理規則",
              "href": "https://law.fsc.gov.tw/LawContent.aspx?id=FL007738&media=print",
              "note": "查期貨職務及登錄。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "面談時核實績效與授權",
      "interviewChecklistQuestions": [
        {
          "label": "給付安排",
          "question": "固定給付、佣金、續期獎金與撤單後調整各怎樣計？"
        },
        {
          "label": "職務範圍",
          "question": "在登錄完成前，可以安排回電或處理哪些書面資料？"
        }
      ]
    },
    "checklist": {
      "title": "先決定想說明哪種商品、留哪種紀錄",
      "summary": "從作品和工作條件各選一個問題。",
      "skillsHeading": "面談作品",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "把保障說清楚",
          "summary": "用教學商品說明保費、除外責任及如何查是否承保。",
          "interviewQuestions": [
            "由誰確認投保送件與承保時間？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "區分兩種業務請求",
          "summary": "用紙面清單示範登錄未完成時要如何轉接。",
          "interviewQuestions": [
            "機構如何向業務員通知登錄與權限異動？"
          ]
        }
      ],
      "conditionsHeading": "日常節奏",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "新客與續期",
          "summary": "詢問續期保戶與新案的分派。",
          "interviewQuestions": [
            "續期服務列入工作時間還是另外計酬？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "客戶與文件覆核",
          "summary": "詢問聯繫客戶、產品說明和覆核各占多少。",
          "interviewQuestions": [
            "登錄完成前有帶訓及給付嗎？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "線上回覆客戶時，哪些事項需要轉給有權人員？"
      ],
      "crossTrackNote": "兩邊都有客戶接觸，應比較保障、商品服務、文件和權限的實際比重。",
      "offlinePrintHint": "帶一份自編的請求與轉接說明，標出可處理和待核範圍。"
    },
    "desktopExercise": {
      "sectionTitle": "五分鐘紙上試做：四項需求如何分流",
      "summary": "任選一軌。只核權限、資料和交接，不做商品推薦或交易。",
      "publicLinks": [
        {
          "label": "保險招攬工作參考",
          "href": "https://www.onetonline.org/link/summary/41-3021.00#Tasks",
          "note": "職務背景，作答依下方教學單。"
        }
      ],
      "factSummary": "教學單 P6 有四項。甲詢問條款，保險窗口可答；乙要求正式確認承保，由承保主管核准。丙是證券交易指示，目前接件者的登錄尚未確認，應交已具權限的證券業務員；丁是預約一般回電，協調人可排程。\n\n兩窗只能辦理各自獲准事項。\n\n紙上紀錄把可回覆事項與待權責人辦理事項拆成兩欄。逐筆保留編號，列可解說的內容、誰可覆核和下一步狀態。兩個要求來自同一客戶也不能合成一格；安排回電只代表可確認聯絡時段，不能作商品承保、交易同意或人員登錄的證明。轉件單寫接手人及還需取得的確認。未獲正式授權前保持待處理。本題只做分件，無須選產品或擬交易。\n\n兩份紀錄要留同一聯絡序號，商品問題各自列。請標現有的客戶資料、待補資料和審查人。客戶還未同意送件，先停在資訊說明，不能把試算或會面日期當成已授權申請。",
      "taskA": {
        "title": "保險窗口交接",
        "instruction": "數出轉交項目，寫甲與乙的處理差異，以及丙的有權窗口。"
      },
      "taskB": {
        "title": "證券窗口回覆",
        "instruction": "數出轉交項目，區分丙、丁的處理，以及乙由誰核准。"
      },
      "rubricTitle": "核對兩項共用與一項本軌",
      "rubricPassRule": "每軌共三項。",
      "rubricItems": [
        "共用：辨認須送有權人員的項目並清點。",
        "共用：寫出承保主管及已具權限的證券業務員。",
        "保險：甲可答，乙須送核。",
        "證券：丙須轉給有權人員，丁可排程。"
      ],
      "sampleAnswerA": "兩項須轉：乙由承保主管核准，丙交已具權限的證券業務員。甲可說明條款，不能由本窗口先確認乙。",
      "sampleAnswerB": "乙、丙共兩項須交其他權責人。乙交承保主管，丙交已具權限的證券業務員。丁是一般回電，可以由協調人排程。",
      "publicLinksHeading": "金融職務背景：",
      "factSummaryHeading": "商品請求清單：",
      "sampleAnswerALabel": "招攬回覆範例：",
      "sampleAnswerBLabel": "證券窗口範例：",
      "rubricHeading": "每軌自檢：共用項及本軌項",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "再比較一種金融客戶工作",
      "summary": "選還想知道的商品、職缺或核准權條件。",
      "cards": [
        {
          "id": "compare",
          "badge": "找相鄰職務",
          "meta": "金融服務",
          "tone": "neutral",
          "title": "看看另一組金融業務工作",
          "description": "對照不同職缺的客戶服務及商品責任。",
          "purposeHint": "還在看不同路線時使用",
          "ctaLabel": "找其他金融業務對照",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "記錄條件",
          "meta": "面談備忘",
          "tone": "neutral",
          "title": "把登錄和佣金問題寫下來",
          "description": "將商品、人員權限和業績計算疑問帶去面談。",
          "purposeHint": "適合對照不同機構",
          "ctaLabel": "整理金融業務面談問題",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "探索興趣",
          "meta": "何倫 60 題",
          "tone": "roleA",
          "title": "看看偏好保障或其他金融產品",
          "description": "把核對條款、客戶聯繫和文件覆核分開思考。",
          "purposeHint": "尚未決定要去哪個產業時參考",
          "ctaLabel": "探索金融客戶活動興趣",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "工作方式",
          "meta": "業績與處理期限",
          "tone": "roleB",
          "title": "衡量需要的銷售節奏",
          "description": "對照售後、續期、開戶與審查工作。",
          "purposeHint": "看徵才條件時使用",
          "ctaLabel": "比較金融業務工作節奏",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "各自的職務檔案",
      "profileLinks": [
        {
          "label": "保險業務員職務說明",
          "href": "/zh-TW/career/jobs/insurance-sales-agents"
        },
        {
          "label": "證券期貨與金融服務業務員檔案",
          "href": "/zh-TW/career/jobs/securities-commodities-and-financial-services-sales-agents"
        }
      ]
    },
    "faqs": [
      {
        "id": "role",
        "question": "保險業務員與證券期貨業務員怎麼分？",
        "answer": "教育部職能平台的保險途徑用保障需求、商品解說和保險文件來說明業務。證券途徑則列受託買賣與完成登記的責任。應徵時把商品範圍、所屬機構及登錄分開核對，並請主管各舉一項新人能獨自處理和必須交覆核的工作。"
      },
      {
        "id": "pay",
        "question": "可以用保險職類表估其他辦金融商品的職缺嗎？",
        "answer": "兩份表有同一輪的受僱職類。保險代理人（含保險業務員）為每月 64,711 元、全年 101.3 萬元；證券金融交易員及經紀人為每月 81,042 元、全年 153.8 萬元。兩個市場參考均不能代替職缺待遇，也不能用其中一組估所有其他金融服務職缺。\n\n把保障底薪、獎金計算、遞延或預支、追回和證照訓練費拆開。保險端可核續約服務、申請資料查核是否算職等；證券期貨端核完成登錄後的工作範圍、委託查核及客戶分派。只整理名單、須靠別人成交才有給付、又沒有受監督的交件機會，會影響可累積的經驗。用同地同級保底月數換算年額，另試算不同成交及追回情境，未承諾獎金不計入保證薪。"
      },
      {
        "id": "qualification",
        "question": "同一家金融集團內，證券和期貨可共用登錄嗎？",
        "answer": "先查所屬機構、登錄人員與工作範圍。兩類業務各有條件，不會因同一品牌就自動涵蓋。"
      },
      {
        "id": "approval",
        "question": "可向客戶解說就可以辦交易嗎？",
        "answer": "不能從說明或回電推定可受理。查身分、活動範圍及有權角色，超出範圍就交接。"
      },
      {
        "id": "software",
        "question": "客戶管理系統會自動核准商品服務嗎？",
        "answer": "先核系統所顯示的是資料齊備還是具權限人員的確認。保險業務員登錄應依金管會規則查所屬公司與可招攬險種；證券端另查登記與業務類別。工具可列缺欄或提示待核。是否受理，仍交適用業務的有權人員確認，並保留正式紀錄。"
      },
      {
        "id": "move",
        "question": "從保險轉證券期貨，哪些經驗能用？",
        "answer": "客戶溝通、紀錄與交接經驗可用。要另外核產品、資格、機構與實際登錄。\n\n把面談、商品說明、留存客戶已確認資訊和交給主管核對的紀錄列為可轉用技能。再另查目標部門做的是下單協作、開戶、客戶維護、商品說明或其他法令列明的工作；需要的新資格按工作內容核。可做一頁演練說明清單，列客戶目的、文件版本、費用與不能先承諾的事情，說明先由哪位有權人員確認。作品可用公開文件與紙上設定，別附客戶交易和私人資訊。這樣更能看見你是否只會背商品，還是會判斷什麼問題需要另找正確職務處理。"
      },
      {
        "id": "career-transition-2",
        "question": "保險業務員登錄和證券商業務人員的資格有何差別？",
        "answer": "先確認受聘機構和實際業務。金管會相關規則分別規範保險業務員及證券商負責人與業務人員，工作的登錄、證明及管理文件應按各自規定核對。不能用一邊的登錄代替另一邊的資格。考試或訓練也要與正式任用、可銷售項目、可接的資料拆開核。面談時用職缺列出的工作問：新人先做哪些非授權作業，完成所需資格前不得做哪一種事；由誰審服務紀錄，如果商品改由其他業務線負責，彼此怎樣交接。以實際授權商品和書面任用核實。"
      },
      {
        "id": "career-transition-3",
        "question": "有底薪也可能收入不穩，應該怎麼看聘書？",
        "answer": "把固定月薪、保證月數、績效、津貼和可被調整的佣獎分開。再算自己找客戶、處理舊案和受訓需多少有薪工時，有無因產品取消、合約變更或離職而調整給付。保障商品與證券服務可能有不同維護工作，但不能憑名稱推斷每家公司的獎金或客戶分派。先問主管能否拿到書面計算方法、起算門檻與相關時點。最後分別列最少可取得和例外發生時會變動的收入，才不會把最好的一個月當為全年的待遇。"
      }
    ],
    "sourceGroups": [
      {
        "id": "tw-finance-career-paths",
        "title": "兩條金融職涯的職能說明",
        "links": [
          {
            "label": "教育部 UCAN｜保險就業途徑",
            "href": "https://ucan.moe.edu.tw/search/search_1_4.aspx?f1=FNC&f2=25",
            "note": "核對推廣保險、保障需求與保險文件等任務。"
          },
          {
            "label": "教育部 UCAN｜證券及投資",
            "href": "https://ucan.moe.edu.tw/search/search_1_4.aspx?f1=FNC&f2=22",
            "note": "核對證券營業員及期貨商受託買賣業務的職務描述。"
          }
        ]
      },
      {
        "id": "tw-pay",
        "title": "臺灣保險職類資料",
        "links": [
          {
            "label": "勞動部表 3 各行業合計",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "按保險代理人含業務員職類查詢。"
          },
          {
            "label": "職類別薪資表 13 金融及保險業",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435013.ods",
            "note": "依產業列出月薪與全年所得。"
          }
        ]
      },
      {
        "id": "roles",
        "title": "職務分工參考",
        "links": [
          {
            "label": "保險銷售工作內容",
            "href": "https://www.onetonline.org/link/summary/41-3021.00#Tasks",
            "note": "任務參考，登錄按臺灣規則。"
          },
          {
            "label": "證券與其他金融服務工作",
            "href": "https://www.onetonline.org/link/summary/41-3031.00#Tasks",
            "note": "任務參考，不當作臺灣登錄依據。"
          }
        ]
      },
      {
        "id": "taiwan-assignment-scope",
        "title": "臺灣任用與服務範圍原文",
        "links": [
          {
            "label": "保險業務員管理規則",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0390016",
            "note": "核保險業務員資格、登錄及公司管理。"
          },
          {
            "label": "證券商負責人與業務人員管理規則",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=G0400020",
            "note": "核證券商業務人員範圍、資格及任用。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "climate-change-policy-analysts-vs-political-scientists",
    "locale": "zh",
    "title": "气候变化政策分析师 vs 政治学家：政策简报里的证据怎么核？",
    "description": "比较排放与政策情景的口径核验，以及制度、政策实施与公众意见的研究方法。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "两地直接排放有差，但一地缺购电数据，无法比较总量。两期调查问法不同，不能判断支持率走势。气候政策分析师先把用电、直接排放和统计期对齐，再谈方案效果。政治学家则查访谈、公开文件和样本，判断数据能不能说明意见或制度变化。想做气候方案比较，可以看气候政策；想研究规则如何形成、实施或被理解，可以看政治学方向。",
      "roleA": {
        "badgeTitle": "气候变化政策分析师",
        "riasecLabel": "霍兰德 前三维 IEC",
        "aliases": "气候政策分析、减缓与适应政策研究",
        "keywords": "排放清单、减排情景、政策备选"
      },
      "roleB": {
        "badgeTitle": "政治学家",
        "riasecLabel": "霍兰德 前三维 IAE · 档案码 IA",
        "aliases": "政治学研究人员",
        "keywords": "制度、政策过程、公众参与和调查"
      },
      "interviewBoundaryTitle": "先问产出是方案还是研究结论",
      "interviewBoundaryQuestions": [
        "谁确认气候模型的边界，成果要写方案成本还是数据口径？",
        "研究者能决定问题和样本，还是主要整理既有政策与调查？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 IEC 与 IA。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "同一份政策简报，保留两条证据链",
      "summary": "清单可用于方案比较，调查与文件用来判断政治过程。",
      "ariaLabel": "气候证据和政策过程研究按出处、时期和评价目标交接",
      "leftZoneTitle": "气候政策侧",
      "leftSteps": [
        {
          "title": "核排放范围",
          "detail": "注明直接排放、间接购电或模型估计各来自哪里。"
        },
        {
          "title": "比较备选方案",
          "detail": "确保同年、同单位和同范围后再比较。"
        },
        {
          "title": "写出实施条件",
          "detail": "标出变化来自数据、假设还是拟实施政策。"
        }
      ],
      "centerZoneTitle": "在共同简报里交两种结论",
      "upperBridge": {
        "title": "共享时间和适用范围",
        "line1": "交给另一组可以核对的年份、样本、单位和原件。",
        "line2": "把项目决策和证据描述分栏。"
      },
      "lowerBridge": {
        "title": "退回超过数据的说法",
        "line1": "将可比的指标、需要补证的主张和审批权限分别标出。",
        "line2": "未核的文件不能写成已生效。"
      },
      "rightZoneTitle": "政治学研究侧",
      "rightSteps": [
        {
          "title": "确定所问问题",
          "detail": "先辨制度变化、观点变化还是政策执行效果。"
        },
        {
          "title": "查研究设计",
          "detail": "对照问卷问题、样本招募和事件发生日期。"
        },
        {
          "title": "写结论边界",
          "detail": "说明哪些只是观察，不足以支持趋势或原因。"
        }
      ]
    },
    "matrix": {
      "title": "把方案报告和研究报告对照着看",
      "summary": "北京两份高校原件可拿来对照工作交件。清华地学系气候政策研究岗列方案影响评估、数据分析、模拟和问卷。清华社会治理与发展研究院的岗位列课题研究、报告和政策建议，接受政治学背景。两类工作可能都做问卷。前者要说明问卷和模型怎样支持某个选项，后者要说明证据能支持哪种关于治理或政策实施的判断。用两份公告核工作任务与学科背景，当前缺额以最新招聘为准。\n\n展开后三行查准备、工作周期和转岗。\n\n气候分析遇到两个县的能源数据，先比核算边界、基准年与数据覆盖率。政策评估可能需要说明哪些差异来自分类、缺测或者不同更新周期。政治学研究则查样本、机构权限与调查问题，说明一种数据能支持哪些解释，是否还有其他说法。即使能画出趋势，也要在简报上写明它回答的是排放、分配、制度变化还是公众态度。\n\n如果目标岗位同时要与政府或企业沟通，练一件支持决策的公开材料。从原数据附上版本、定义、适用范围，给出一个目前能比较的结果和一种需要新证据的解释。再用一段话写不同受众会怎样核读。从气候研究转向政治学可重点补调查或制度案例，从政治学转到排放政策则练清单边界和起算期。\n\n排放清单先定义地区、组织、活动、报告期和单位。它回答的是按所选边界计入了多少排放。问卷或访谈则从政策制度、参与者、问题措辞和覆盖范围分析各方参与或看法。清单没有直接测量支持程度，调查也不提供工程措施实际减排的证据。读一份政策材料时，可将用电、交通或运行范围的统计依据与公众意见材料分列，再由研究者说明彼此的联系。雇主若希望同一人做两件事，可核工作比例、能否接触原始数据以及谁审核结论。\n\n国内气候方向可以从重点排放单位的数据质量与履约材料、适应行动的风险评估与年度跟踪切入。生态环境部对全国碳市场的 2026 年通知列出纳入管理的行业和单位，企业与省级主管部门承担的材料责任需要分开。适应进展报告关注风险与应对结果，不能拿应对计划当作已经执行。政治学方向仍需独立建立政策过程或调查证据，不能直接用企业年度排放替代。",
      "roleAColumn": "气候政策证据",
      "roleBColumn": "制度与政治研究",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "核心问题",
          "roleA": "方案在什么边界内能减排或降低风险？",
          "roleB": "如何用制度、参与或意见资料检验一种解释？",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作材料",
          "roleA": "排放清单、行业资料、假设和政策情景。",
          "roleB": "访谈、问卷、制度文本和执行记录。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "主要交件",
          "roleA": "带影响和不确定性的方案备忘录。",
          "roleB": "研究设计、证据解释和结果说明。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "风险点",
          "roleA": "换了单位或纳入范围，变化量可能不可比。",
          "roleB": "换了样本或问法，不能直接做意见趋势判断。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "入行准备",
          "roleA": "展示范围、基线与方案对应关系。",
          "roleB": "展示研究问题、编码证据与可复查的解释。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "工作节奏",
          "roleA": "问哪些工作随政策窗口、统计更新和评审调整。",
          "roleB": "问调研周期、同行评审和公开报告的时间。",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "技能切换",
          "roleA": "数据和简报能力可用，补制度、研究设计。",
          "roleB": "方法核查能力可用，补排放和政策实施细节。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "第三方简报把旧图放进了新版本",
      "summary": "纸面案例同时遇到排放边界和意见调查不一致。",
      "triggerLabel": "电力未纳入，调查问法变了：",
      "triggerBody": "一处统计只列直接排放，另一次调查的问题不一样。",
      "triggerCaveat": "两条证据都要写限度，不能靠同一张图确认趋势。",
      "rows": [
        {
          "stage": "写排放可比范围",
          "roleLabel": "气候数据侧",
          "tone": "roleA",
          "verifiedFacts": "两组数据可分别查到项目范围。",
          "openGaps": "总量的共同范围不足。",
          "actionAndApproval": "只报能直接比较的分项，列待补数据。"
        },
        {
          "stage": "写调查的样本限制",
          "roleLabel": "政治研究侧",
          "tone": "roleB",
          "verifiedFacts": "两次问卷的问法不同。",
          "openGaps": "样本差异及变化原因未核。",
          "actionAndApproval": "把观察差与趋势判断分开，交报告复核人。"
        }
      ],
      "recoveryAcceptanceTitle": "送审时保留的检查项",
      "recoveryAcceptanceCriteria": "能从摘要追到数据日期、单位、样本和文件原件。",
      "defenseLayerNote": "政策生效日期也要查原件，意见征集不等于实施。"
    },
    "payAndCerts": {
      "title": "大陆科研技术服务业背景",
      "summary": "同一行业门类数据不能拆出两个方向的岗位差。",
      "salaryHeading": "2025 年行业年平均工资",
      "salaryBody": "国家统计局 2025 年城镇单位行业工资表 2、表 5 中，科学研究和技术服务业城镇非私营单位就业人员税前年平均工资为 182,064 元，城镇私营为 83,560 元。\n\n两岗引用同一行业，不是各自工资。\n\n比较同城、同职级、同合同期，先拆固定薪、项目补贴和课题期限，然后查只做数据整理还是负责气候方案审核或调查设计。向用人方核交件与定级。 当两个研究岗位分别在科研服务、公共管理或咨询单位时，先核国家统计表覆盖哪类单位和劳动关系。不能把某行均值解释成这份项目聘书，也不能从地区、资历或学位单独推导待遇。取实际书面固定额，另附成果评审能否带来职等变化、需要参加多少会议或现场访查、哪些支出自己负担。准备两张表：较保守的一张只用有保障的给付，另一张加上已书面约定的条件给付。差距主要由哪几项组成，可以成为谈判时用得上的问题。研究经费按机构及项目周期确认，续聘没有明确承诺就按零另算。",
      "certs": [
        {
          "name": "碳排放管理员技能标准",
          "officialScope": "人社部与生态环境部制定的 2023 年碳排放管理员国家职业标准列出分级技能要求。",
          "workplaceBoundary": "该标准可说明核算、核查等相邻工作能力。应聘气候政策岗位仍须核对政策研究、情景分析以及是否承担单位报送。",
          "verificationTips": "先向用人单位确认是政策分析、内部盘查还是核查项目，再准备对应的政策说明或记录。",
          "officialLinks": [
            {
              "label": "碳排放管理员国家职业标准原件",
              "href": "https://enlaw.zuel.edu.cn/upload/20240310/202403102330049502.pdf",
              "note": "中南财经政法大学转载人社部及生态环境部制定的文件。"
            }
          ]
        },
        {
          "name": "政治学研究生教育与证据训练",
          "officialScope": "教育部研究生教育学科专业目录列有政治学。调查研究、政策评估或政治学教研岗位按用人单位确定具体方法和学历要求。",
          "workplaceBoundary": "目录是培养与学位分类。准备政治研究稿时仍须说明样本、分析方法及能支持的结论，发表权限依团队规范。",
          "verificationTips": "对照岗位是做调研、写政策简报还是从事学术研究，准备能展示方法和限制的工作样本。",
          "officialLinks": [
            {
              "label": "教育部研究生教育学科专业目录",
              "href": "https://fx.xwapp.moe.gov.cn/article/202209/63214de5f858056a22552341.html",
              "note": "查政治学 0302。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "面谈时核定任务深度",
      "interviewChecklistQuestions": [
        {
          "label": "研究职责",
          "question": "会选数据和确定研究设计，还是只整理项目附件？"
        },
        {
          "label": "期限和资金",
          "question": "合同适用多久，调研、出差和发布是否计入工作量？"
        }
      ]
    },
    "checklist": {
      "title": "你想长期追问哪类证据",
      "summary": "选择一份作品和一种适合的工作安排。",
      "skillsHeading": "可以展示的分析",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "把排放比较条件列全",
          "summary": "说明同口径需要什么单位、年份和项目范围。",
          "interviewQuestions": [
            "方案备忘录由谁复核假设？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "找出不能直接比的调查",
          "summary": "说明问法或样本改变时数据能用于什么。",
          "interviewQuestions": [
            "报告发布前谁审核推论范围？"
          ]
        }
      ],
      "conditionsHeading": "适合的工作周期",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "政策和数据更新",
          "summary": "查是否要解释数据给行业或项目伙伴。",
          "interviewQuestions": [
            "数据更新会怎样影响方案交期？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "调研到写作",
          "summary": "估计访问、整理材料和写报告分配的时间。",
          "interviewQuestions": [
            "要做完整研究，还是快速提交议题简报？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "哪种不确定结论可以写进正文，谁审核？"
      ],
      "crossTrackNote": "共同工作是核证据，差异在排放和方案判断，或制度和行为解释。",
      "offlinePrintHint": "准备一份带范围说明的样例，圈出不能用来下结论的数据。"
    },
    "desktopExercise": {
      "sectionTitle": "五分钟纸面试做：给两条结论标可比性",
      "summary": "任选一轨，仅用简报里的教学表。",
      "publicLinks": [
        {
          "label": "气候政策任务资料",
          "href": "https://www.onetonline.org/link/summary/19-2041.01#Tasks",
          "note": "职业参照，数据只用下方教学表。"
        }
      ],
      "factSummary": "教研表 C5：甲地直接排放 72 单位、购电 13 单位；乙地直接排放 90 单位，购电未报。第一期问支持不支持新方案，答是 62%；第二期问支持不支持增缴费用，答是 51%。没有样本来源。两地直接排放采用同一统计期、定义和方法。\n\n简报只刊有明确口径的陈述，项目编辑批准。\n\n复核卡要求先给能直接比较的两行各写期间、范围和方法，再另起一栏记缺项及其影响。购电未报和报告为零是不同状态，不能用零补表。问卷端将两期题名贴在比例旁，是否支持方案与是否支持新增费用是不同对象。数字差写百分点，结论只说是两项公开结果的差，不能下同一指标上升或下降的判断。末尾写需要补的原件、文稿送项目审批人，不把提交当刊登。",
      "taskA": {
        "title": "气候侧回执",
        "instruction": "复算直接排放差，说明总量能否比较及由谁批准发布。 写明两地数据的同口径条件、可比较的直接排放差和不能比较的范围。"
      },
      "taskB": {
        "title": "研究侧回执",
        "instruction": "列两期各自问法及比例，算百分点差，写缺什么原件、能否判趋势及批准人。"
      },
      "rubricTitle": "把结果和限制写在一起",
      "rubricPassRule": "满足两项共用及本轨一项。",
      "rubricItems": [
        "共用：说清本轨比较少了哪类信息。",
        "共用：项目编辑批准简报。",
        "气候：用两地直接排放求差。",
        "研究：列两期问法、比例、百分点差及待补原件，不推断趋势。"
      ],
      "sampleAnswerA": "直接排放量按同一统计期、定义和方法记录。90−72＝18 个单位，乙地直接排放多 18。乙地没有购电数据，不能比总量。简报由项目编辑批准。",
      "sampleAnswerB": "第一期支持新方案 62%，第二期支持增缴费用 51%，相差 11 个百分点。问题不同，待补两期完整问卷与样本来源；现有比例不能说明意见趋势。交项目编辑批准。",
      "publicLinksHeading": "气候政策任务参照：",
      "factSummaryHeading": "简报教学表：",
      "sampleAnswerALabel": "气候回执示例：",
      "sampleAnswerBLabel": "研究回执示例：",
      "rubricHeading": "每轨自检：共用项和本轨项",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "接着比较一条政策研究路径",
      "summary": "按还要确认的工作问题选工具。",
      "cards": [
        {
          "id": "compare",
          "badge": "比较方向",
          "meta": "其他政策岗位",
          "tone": "neutral",
          "title": "看一组相邻政策或研究岗位",
          "description": "比较数据、简报和正式决定由谁负责。",
          "purposeHint": "考虑多个研究方向时参考",
          "ctaLabel": "查其他政策研究对照",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "记录面谈",
          "meta": "证据与发布",
          "tone": "neutral",
          "title": "写下研究范围与审批问题",
          "description": "记录研究设计、数据、报告和审批各由谁承担。",
          "purposeHint": "面谈前准备",
          "ctaLabel": "保存政策研究问题",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "探索兴趣",
          "meta": "霍兰德 60 题",
          "tone": "roleA",
          "title": "看看更喜欢清单还是调查",
          "description": "比较政策情景、证据整理和制度研究的活动偏好。",
          "purposeHint": "稳不定方向时参考",
          "ctaLabel": "探索政策证据兴趣",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "工作方式",
          "meta": "课题节奏",
          "tone": "roleB",
          "title": "评估研究周期与沟通量",
          "description": "看看能否接受数据更新、访问和反复审稿。",
          "purposeHint": "对比岗位条件时用",
          "ctaLabel": "探索研究工作节奏",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查两项职业资料",
      "profileLinks": [
        {
          "label": "气候变化政策分析师岗位档案",
          "href": "/zh/career/jobs/climate-change-policy-analysts"
        },
        {
          "label": "政治学家职业档案",
          "href": "/zh/career/jobs/political-scientists"
        }
      ]
    },
    "faqs": [
      {
        "id": "role",
        "question": "两者都研究政策，怎么选？",
        "answer": "气候政策分析强调排放、调整与减缓方案，政治学研究强调制度、决策过程、行为及证据判断。读真实任务比看标题可靠。"
      },
      {
        "id": "pay",
        "question": "科研服务业年均能算职业差吗？",
        "answer": "行业平均和父组统计不能替两个具体岗位定价。先拆固定薪期、项目奖金、出差报销和合同空档。气候岗核能否负责排放边界、模型更新及结果审核；政治学岗位核研究设计、调查方法复核和分析署名是否用于定级。只拼现成图表而看不到数据和审查过程，较难积累独立工作证据。同城同级按保证聘期折固定年额，再另列调研、发表或赶交件的工时与自付费用；条件奖金单独列。"
      },
      {
        "id": "entry",
        "question": "作品集怎么体现不同方向？",
        "answer": "气候政策可以放一份带基线、单位及影响假设的方案比较。政治学可放研究设计、文档或样本选择的依据。清华政治学系刊载的政治认知研究使用调查数据，将外语习得与政治认知的度量分开。这类材料可用于练习核对变量与样本，并说明研究结论适用于哪些人。"
      },
      {
        "id": "tool",
        "question": "工具能自己判两地数据可比吗？",
        "answer": "工具能查格式、标签或缺项。核实际统计范围、样本与政策版本仍要靠人。"
      },
      {
        "id": "switch",
        "question": "气候政策经验怎样转政治学研究？",
        "answer": "可沿用简报、政策资料和证据核查，补制度知识、访谈或问卷研究设计。"
      },
      {
        "id": "authority",
        "question": "分析人员可决定报告或政策生效吗？",
        "answer": "研究者能说明证据和建议。发布与正式政策生效由有权机构按程序处理。"
      },
      {
        "id": "criteria-and-career-2",
        "question": "做职业转换，应先学政策框架还是统计与调查？",
        "answer": "取决于缺哪一种可交付成果。气候政策工作可以试着围绕一份公开行动方案标出基准年、目标年、适用部门、指标和资料来源，为什么调整边界也要说明。政治学方向可选同一个议题的公开咨询，用问题列表说明谁进入样本、哪些群体没有资料以及意见与可验证行动如何区分。两边都可练资料检索和清楚写限制；前者要补排放或能源数据结构，后者要补识别机制和规范的研究设计。先完成一份可以被复核的短报告，再决定要上哪种课程或寻哪种业务实践。\n\n要判断研究工作真正使用什么材料，可以顺着一个城市交通项目读两份相邻的报告。减排分析先说明公共交通、道路活动及电力使用哪些计入，以及使用的数据适用于哪一年。政策研究可能查通车、参与、预算决议和咨询反馈，给出行政或政治环节上的解释。假设其间更改统计范围，排放侧要说明基准是否重算；社会研究侧要说明观察到的群体是否变了。使用原始记录的人要知道哪种改动由资料提供方确认，哪种需要在研究设计内解释。面谈中可以问实际服务的地理单位、能不能定期回查原始材料，以及什么程度的证据才能向外发布。愿意跑资料、解释数字及负责跨部门复核的人可以沿着这条链筛选应聘方向。"
      },
      {
        "id": "criteria-and-career-3",
        "question": "政策简报和学术研究为何容许的判断不同？",
        "answer": "决策简报要让读者在一定期限内看见选项、采用条件、风险与责任人。它可以列出尚未知的数据和待权威确认的安排；不得把拟议措施写成必然收益。学术研究则需要选择能回答问题的方案，交代检验方法及可能推翻假设的信息。政策团队可能合并负责资料和简报，也可能让不同岗位对各自交件负责。面谈可请对方区分提议、评估、获批和执行几步；再问如果证据支持相反结果，新人能否如实反映和修改。\n\n先将法定或机构薪级、聘期、写报告与田野调查工时、差旅和续聘拆开。同一单位里，写政策方案、做项目汇报、维护目录或开展访谈可能是不同层次的岗位。不能仅凭“助理研究员”或“政策分析师”确定职级。将书面确定的保底工资折到同一段时间，再按面谈给出的功劳分配、进修时间和发表条件理解发展机会。若一个岗位只允许汇总材料，另一个能参与方案或方法审查，比较的重点还包括哪份工作会给你可迁移的判断能力。"
      }
    ],
    "sourceGroups": [
      {
        "id": "beijing-role-evidence",
        "title": "北京同校职责原件",
        "links": [
          {
            "label": "清华地学系｜气候政策研究岗位",
            "href": "https://www.dess.tsinghua.edu.cn/info/1124/1453.htm",
            "note": "看职责 1–3 项的影响评估、问卷和研究报告；为历史招聘样本。"
          },
          {
            "label": "清华社会治理与发展研究院｜研究岗位",
            "href": "https://www.sgd.tsinghua.edu.cn/rczp.htm",
            "note": "研究助理栏列政治学等背景、课题研究、报告和政策建议。"
          }
        ]
      },
      {
        "id": "cn-pay",
        "title": "大陆科研技术服务业口径",
        "links": [
          {
            "label": "国家统计局 2025 科研和技术服务业工资",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "读分行业与所有制栏目。"
          }
        ]
      },
      {
        "id": "work",
        "title": "气候与制度研究任务",
        "links": [
          {
            "label": "气候政策职业活动",
            "href": "https://www.onetonline.org/link/summary/19-2041.01#Tasks",
            "note": "看资料综合与政策分析。"
          },
          {
            "label": "清华大学政治学系：政治认知的调查研究",
            "href": "https://www.dps.tsinghua.edu.cn/info/1114/2686.htm",
            "note": "核对研究问题、调查数据和变量度量。"
          },
          {
            "label": "政治学家的研究活动",
            "href": "https://www.onetonline.org/link/summary/19-3094.00#Tasks",
            "note": "看制度、政策和行为分析。"
          }
        ]
      },
      {
        "id": "cn-climate-programs",
        "title": "大陆气候工作原件",
        "links": [
          {
            "label": "生态环境部：2026 年全国碳市场工作",
            "href": "https://www.mee.gov.cn/xxgk2018/xxgk/xxgk06/202602/t20260209_1143900.html",
            "note": "重点行业、排放数据质量、地方主管机关与企业职责。"
          },
          {
            "label": "生态环境部：中国适应气候变化进展报告（2025）",
            "href": "https://www.mee.gov.cn/ywdt/xwfb/202606/t20260617_1159586.shtml",
            "note": "气候适应风险、行动与进展跟踪的全国原件。"
          },
          {
            "label": "生态环境部：国家应对气候变化“十五五”规划",
            "href": "https://www.mee.gov.cn/xxgk2018/xxgk/xxgk03/202607/t20260729_1163021.html",
            "note": "规划范围和参与落实的政府部门。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "climate-change-policy-analysts-vs-political-scientists",
    "locale": "en",
    "title": "Climate Policy Analyst vs. Political Scientist: What Can the Evidence Support?",
    "description": "Compare emissions and policy options with research on institutions, public opinion and political behavior.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "Two counties report different direct-emissions totals, and one is missing purchased electricity. Two survey questions measure different things, so they cannot establish a trend in public support. The climate policy analyst checks what the emissions totals cover before recommending an option. The political scientist checks whether the survey and its sample support a claim about opinion. Choose climate policy for evaluating climate options and assumptions; choose political science for testing explanations about institutions, policy or political behavior.",
      "roleA": {
        "badgeTitle": "Climate change policy analysts",
        "riasecLabel": "Holland top 3 IEC",
        "aliases": "Climate policy analyst",
        "keywords": "Emissions boundaries, options, implementation assumptions"
      },
      "roleB": {
        "badgeTitle": "Political Scientists",
        "riasecLabel": "Holland top 3 IAE · profile code IA",
        "aliases": "Political scientist, political research roles",
        "keywords": "Institutions, research design, survey comparability"
      },
      "interviewBoundaryTitle": "Ask what kind of evidence the role owns",
      "interviewBoundaryQuestions": [
        "Does the analyst maintain the emissions model or primarily synthesize results for a memo?",
        "Does the researcher design the study, analyze existing surveys or write a summary for decision makers?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report IEC and IA. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "Two evidence streams go into a policy briefing",
      "summary": "Keep scientific measures and claims about institutions or behavior separately auditable.",
      "ariaLabel": "Emissions evidence and political research meet in a brief with separate limits",
      "leftZoneTitle": "Evaluate climate options",
      "leftSteps": [
        {
          "title": "Check measure and boundary",
          "detail": "Identify whether the dataset covers direct emissions, purchased energy or a modeled estimate."
        },
        {
          "title": "Compare eligible evidence",
          "detail": "Use a consistent period and scope or label the comparison unavailable."
        },
        {
          "title": "Write the options memo",
          "detail": "Explain expected impacts, uncertainty and implementation conditions."
        }
      ],
      "centerZoneTitle": "Share a brief with named limits",
      "upperBridge": {
        "title": "Transmit definitions and dates",
        "line1": "Give both teams the source, unit and period.",
        "line2": "Mark estimates and observations separately."
      },
      "lowerBridge": {
        "title": "Return reviewed claims",
        "line1": "Use distinct statements for emissions and public or institutional responses.",
        "line2": "Identify which claim needs an additional source."
      },
      "rightZoneTitle": "Test an institutional or behavioral explanation",
      "rightSteps": [
        {
          "title": "Define the question",
          "detail": "Specify the institution, people and event being compared."
        },
        {
          "title": "Check research design",
          "detail": "Compare sample recruitment, wording and collection dates."
        },
        {
          "title": "Report inference limits",
          "detail": "Separate descriptive results from conclusions about change or cause."
        }
      ]
    },
    "matrix": {
      "title": "Compare an options memo with a research brief",
      "summary": "The last three rows cover preparation, work rhythm and mobility.\n\nTake a city inventory and an opinion survey on the same policy. The inventory can describe measured or estimated emissions under specified boundaries. The survey can support a conclusion about responses from its sample if timing, recruitment and question wording allow it. The inventory does not measure what people believe, and the survey does not supply an emissions total. A policy analyst may check which mechanisms could change the inventory. A political researcher may test whether different institutions or groups explain the responses.\n\nUse that distinction to choose a first assignment. If the job requires an emissions briefing, ask for the baseline, methods, version control and how a revised estimate is approved. If the job centers on institutional or survey research, ask who owns the sample and how a claim about different groups can be reviewed. California’s statewide inventory and New York’s climate progress reporting are examples of agencies publishing under their own definitions. Examine coverage and reporting periods before trying to combine them. A clear portfolio can justify keeping datasets separate even if joining them is technically easy.\n\nAn inventory can represent emissions for a defined set of locations, activities and periods after the author shows which entities and sources were included. The policy analyst can then compare measures against the baseline, state what the scenarios assume and flag gaps in the records. A political study often asks how an institution made a choice, what attitudes a defined population reported, or what explains a change in participation. It needs the appropriate observations and a method that matches the question. In one policy program, both kinds of documents can sit side by side. A memo about community acceptance does not replace an emissions estimate and an inventory does not reveal who supports a measure. In interviews, ask which of the two artifacts the opening is responsible for.",
      "roleAColumn": "Climate policy evidence",
      "roleBColumn": "Political science evidence",
      "expandButtonLabel": "Show 3 more: Preparation, Work rhythm, Transition",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "Central question",
          "roleA": "What action may reduce emissions or manage a climate risk under these assumptions?",
          "roleB": "How do institutions, preferences or policy processes explain the observed pattern?",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "Evidence",
          "roleA": "Inventories, emissions factors, physical data and implementation scenarios.",
          "roleB": "Surveys, interviews, policy documents and institutional records.",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "Deliverable",
          "roleA": "Policy options and an explicit estimate with limits.",
          "roleB": "Research design, analysis and defensible interpretation.",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "Uncertainty",
          "roleA": "Different coverage, year or unit can prevent a direct comparison.",
          "roleB": "Different wording, timing and population can prevent trend claims.",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "Preparation",
          "roleA": "Show an emissions boundary or policy options memo.",
          "roleB": "Show a research question, evidence selection and analysis.",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "Work rhythm",
          "roleA": "Ask how budget decisions and data updates affect deadlines.",
          "roleB": "Ask how long fieldwork, peer review and policy requests usually take in that role.",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "Transition",
          "roleA": "Policy analysis transfers; build study design and political theory.",
          "roleB": "Research design transfers; add emissions accounting and policy implementation evidence.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "Two charts get combined for a committee packet",
      "summary": "The packet contains an emissions comparison and a claim about opinion.",
      "triggerLabel": "Dates and definitions differ: ",
      "triggerBody": "One emissions figure excludes purchased power. The survey changes question wording.",
      "triggerCaveat": "Record limits before combining claims.",
      "rows": [
        {
          "stage": "Qualify the emissions comparison",
          "roleLabel": "Climate review",
          "tone": "roleA",
          "verifiedFacts": "The inventory notes describe different coverage.",
          "openGaps": "The shared series is incomplete.",
          "actionAndApproval": "Show the discrepancy and open a request for data on a common basis."
        },
        {
          "stage": "Qualify the survey comparison",
          "roleLabel": "Political research review",
          "tone": "roleB",
          "verifiedFacts": "The survey files have different wording.",
          "openGaps": "A change in responses may reflect changed measurement.",
          "actionAndApproval": "Do not claim a trend from these files alone; ask for comparable questions and samples."
        }
      ],
      "recoveryAcceptanceTitle": "Check what may be quoted",
      "recoveryAcceptanceCriteria": "Every metric has a date, population or boundary and evidence limits.",
      "defenseLayerNote": "The chair may approve a recommendation. Approval does not turn a weak comparison into a stronger one."
    },
    "payAndCerts": {
      "title": "U.S. data distinguish pay groups and entry preparation",
      "summary": "The available climate wage is for the broader environmental science group.",
      "salaryHeading": "May 2025 employee wage references",
      "salaryBody": "May 2025 BLS OEWS U.S. annual wage median was $82,220 for Environmental Scientists and Specialists, Including Health (19-2041), the parent group used on the climate role page. The $142,080 figure is for Political Scientists (19-3094) specifically. In order from the 10th to the 90th percentile (10th, 25th, 50th, 75th, 90th), the May 2025 national annual rows are Environmental scientist parent group: $52,520, $64,490, $82,220, $107,970, $140,010; and Political science occupation: $83,350, $114,030, $142,080, $174,180, $195,190.\n\nBoth figures cover U.S. wage-and-salary workers, in dollars, and exclude self-employment. The different occupational coverage means the medians cannot establish a two-role gap.\n\nCompare equivalent roles by market, grade and appointment period. Include contract length, benefits and time for research or stakeholder review. BLS lists a master's degree as typical entry education for political scientists; individual roles have specific methods or subject requirements. Treat the source coverage as part of a salary answer. The labor series for environmental scientists includes work beyond climate policy and the political scientist series describes another profession exactly at the published code. Even matching time and geography does not turn those figures into a climate versus politics benchmark. A candidate weighing a funded research term against an employee offer can record salary through the guaranteed period, unpaid transition time, analyst travel, scheduling and any grant restriction on the work. If you plan to continue publishing or handle interviews, check time allocation, reimbursement and credit for the research in addition to the dollar figure.",
      "certs": [
        {
          "name": "Climate inventory training and organization boundaries",
          "officialScope": "EPA guidance describes ways to define which business activities belong in an organizational greenhouse gas inventory.",
          "workplaceBoundary": "This public method can support a work sample. A policy analyst’s appointment and authority to file an inventory or publish an agency finding depend on the assignment.",
          "verificationTips": "Ask whether the first deliverable is a policy memo or inventory, and who owns the boundaries and final release.",
          "officialLinks": [
            {
              "label": "EPA inventory organization boundaries",
              "href": "https://www.epa.gov/climateleadership/determine-organizational-boundaries",
              "note": "See the organizational boundary approaches and consolidation choices."
            }
          ]
        },
        {
          "name": "Graduate training for political science",
          "officialScope": "BLS describes graduate education as typical preparation for political scientists and distinguishes research assistant opportunities for some bachelor’s graduates.",
          "workplaceBoundary": "A public agency and a research center can ask for different coursework and evidence. Responsible publication and restricted-data access remain separate from the degree.",
          "verificationTips": "Look for the required research methods and bring an example that makes recruitment, wording and interpretation limits visible.",
          "officialLinks": [
            {
              "label": "BLS Political Scientists preparation",
              "href": "https://www.bls.gov/ooh/life-physical-and-social-science/political-scientists.htm#tab-4",
              "note": "See Education and the entry-level alternatives."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Questions about the work and pay period",
      "interviewChecklistQuestions": [
        {
          "label": "Evidence responsibility",
          "question": "Does the role own the analysis or compile others' charts for publication?"
        },
        {
          "label": "Contract",
          "question": "Is the cited rate a full-year salary, grant appointment or fixed project fee?"
        }
      ]
    },
    "checklist": {
      "title": "Choose the evidence question you want to answer",
      "summary": "Pick one project and a condition to verify.",
      "skillsHeading": "Work samples",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "Write an emissions boundary note",
          "summary": "Identify the common unit and dates before summarizing an option.",
          "interviewQuestions": [
            "Who reviews scope and emissions assumptions?"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "Write a survey comparison note",
          "summary": "Distinguish an observed response from a trend or causal inference.",
          "interviewQuestions": [
            "Who checks sampling and question comparability?"
          ]
        }
      ],
      "conditionsHeading": "Conditions to compare",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "Feedback from agencies or implementation teams",
          "summary": "Consider the revision cycle for recommendations.",
          "interviewQuestions": [
            "Would I present to multiple stakeholders or work mainly with source data?"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "Research and publication deadlines",
          "summary": "Consider the time for interviews, coding or reviewing an analysis.",
          "interviewQuestions": [
            "Is publication expected or is the role focused on decision memos?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "Who approves publication when a source does not support the original headline?"
      ],
      "crossTrackNote": "Both roles work with policy evidence. The main difference is the phenomenon you analyze and the method used to test it.",
      "offlinePrintHint": "Bring an analysis note stating which claims you would and wouldn't make."
    },
    "desktopExercise": {
      "sectionTitle": "Five-minute paper exercise: mark two claims for review",
      "summary": "Choose a desk. Use only the teaching data below.",
      "publicLinks": [
        {
          "label": "Climate policy analyst task source",
          "href": "https://www.onetonline.org/link/summary/19-2041.01#Tasks",
          "note": "Use the packet for the calculations."
        }
      ],
      "factSummary": "Teaching pack P7. Area X reports 80 units of direct emissions and 20 from purchased electricity. Area Y reports 95 units of direct emissions, but electricity is missing. A survey in year one asks whether residents support 'the plan' and records 54%; year two asks whether they support 'higher fees' and records 48%. Sizes and recruitment details are absent. Both areas use the same reporting period, definition and method for the direct total.\n\nThe editor may publish only clearly scoped statements. The committee chair approves the final brief.\n\nFor the emissions note, identify what the rows count and label any missing component separately. Do not fill gaps with zero. For the survey note, report the two observations in percentage points and put the question wording next to each figure. No inference about why opinions differ is required. The review brief can contain a narrow numeric comparison, a qualification or a request for more evidence. Keep those three kinds of statements distinct.",
      "taskA": {
        "title": "Climate desk note",
        "instruction": "Compare the direct totals, state the common basis and the missing figure that prevents a comparison including purchased electricity, and name the approver."
      },
      "taskB": {
        "title": "Political research note",
        "instruction": "Calculate the observed response difference, say why it is not a trend estimate and name the approver."
      },
      "rubricTitle": "Check the calculation and limit",
      "rubricPassRule": "Meet the shared scope and approval checks plus the one for your desk.",
      "rubricItems": [
        "Both: identify the scope missing in your comparison.",
        "Both: name the committee chair as approver.",
        "Climate: calculate the direct-only difference.",
        "Political science: calculate the difference in percentage points without inferring a trend."
      ],
      "sampleAnswerA": "The direct totals share a reporting period, definition and method. Area Y reports 15 more direct units (95 − 80). Total emissions cannot be compared because Y lacks electricity data. Submit the scoped statement to the committee chair for approval.",
      "sampleAnswerB": "Year one: 54% supported “the plan.” Year two: 48% supported “higher fees.” The recorded results differ by six percentage points. Different questions and missing sample details prevent a trend claim. Submit this scoped statement to the committee chair.",
      "publicLinksHeading": "Climate policy tasks: ",
      "factSummaryHeading": "Teaching figures P7: ",
      "sampleAnswerALabel": "Climate review example: ",
      "sampleAnswerBLabel": "Political research example: ",
      "rubricHeading": "Check the climate memo or the political research note",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "Explore an adjacent research career",
      "summary": "Choose a tool to clarify the kind of analysis you want to do.",
      "cards": [
        {
          "id": "compare",
          "badge": "Compare",
          "meta": "Other research fields",
          "tone": "neutral",
          "title": "Find a nearby policy research pair",
          "description": "Compare how similar roles use physical, institutional or survey evidence.",
          "purposeHint": "Use if considering another field",
          "ctaLabel": "See another policy research comparison",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Notes",
          "meta": "Interview questions",
          "tone": "neutral",
          "title": "Save an evidence accountability question",
          "description": "Write down who selects sources, reviews data and approves claims.",
          "purposeHint": "Use to check the scope of a posting",
          "ctaLabel": "Record a research ownership question",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "Interests",
          "meta": "Holland 60 items",
          "tone": "roleA",
          "title": "Explore interest in different evidence types",
          "description": "Consider working with emissions inventories, survey design or public institutions.",
          "purposeHint": "Use before specializing",
          "ctaLabel": "Explore research activity interests",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Work style",
          "meta": "Project rhythm",
          "tone": "roleB",
          "title": "Assess the fit of technical reviews and deadlines",
          "description": "Think about revisions, stakeholder requests and study time.",
          "purposeHint": "Use when considering actual offers",
          "ctaLabel": "Explore policy research work style",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Read the individual occupations",
      "profileLinks": [
        {
          "label": "Climate change policy analyst profile",
          "href": "/en/career/jobs/climate-change-policy-analysts"
        },
        {
          "label": "Political scientist occupation profile",
          "href": "/en/career/jobs/political-scientists"
        }
      ]
    },
    "faqs": [
      {
        "id": "choice",
        "question": "What is the practical difference between the two roles?",
        "answer": "Climate analysts turn climate evidence into options. Political scientists study institutions, policy and behavior, and ask what evidence supports an explanation.\n\nCalifornia Air Resources Board publishes its statewide inventory series. New York’s energy-sector study documents a different state inventory boundary under its Climate Act. These are concrete examples of policy work products and explain why state methods matter to an analysis."
      },
      {
        "id": "pay",
        "question": "Can the published figures establish a pay gap?",
        "answer": "Compare written appointments at the same level and location. Split guaranteed salary or contract fees from project incentives, travel reimbursement and gaps between appointments. A climate role can credit inventory boundaries, model ownership and review of assumptions. A political research role can credit survey design, fieldwork oversight or responsibility for publishable analysis. If a posting only rekeys other teams’ tables and offers no access to the evidence or feedback, check how it could build those responsibilities. Annualize guaranteed pay from the paid months and divide by comparable paid hours. Keep awards, travel and unpaid fieldwork separate."
      },
      {
        "id": "entry",
        "question": "What would make a strong work sample?",
        "answer": "For climate policy, show boundaries, assumptions and an actionable option. For political science, show a question, a comparison design and a cautious conclusion."
      },
      {
        "id": "software",
        "question": "Can software decide whether two studies are comparable?",
        "answer": "It can detect gaps, units or text differences. An analyst still evaluates concepts, scope, sampling and timing before using the results."
      },
      {
        "id": "move",
        "question": "Can policy analysts switch into political research?",
        "answer": "Policy writing and evidence review transfer. Build research design and institutional knowledge; in the other direction, add emissions and implementation evidence."
      },
      {
        "id": "authority",
        "question": "Does the analyst decide which policy is approved?",
        "answer": "The researcher signs or submits an evidence note under the project’s rules. The decision memo should name the separate roles that recommend, review and approve it. Treat a published scenario as analysis unless the authorized body adopts it."
      },
      {
        "id": "criteria-and-career-2",
        "question": "How do I show relevant work if my degree is in the other field?",
        "answer": "Take one public policy decision and choose an evidence trail you can share. For climate work, make a source register with the reporting entity, scope, baseline, units and data owner, then trace one policy option to a stated change in assumptions. For political science work, define the institution, process or population, organize the available records and state what an alternative explanation would look like. If you use a survey, the questionnaire, sample and field period help a reader understand how to interpret a percentage. Include what you cannot determine from current evidence. One short appendix they can check is more substantial than a long summary without sources. Ask the team who reviews methods and what a junior person is expected to produce first.\n\nMany teams need a written method note that survives a staff change. Try using a public building or transportation example. A climate policy note can map the geographic boundaries and dates of relevant energy and emissions records. A political study can trace which groups were consulted and how an agency adopted the policy. A map or a popularity measure answers only one part of the decision. When comparing work conditions, ask whether you would maintain those data sources, write an independent interpretation or coordinate approval. Tie the proposed output to a reader, an intended decision and a clear limit. That is more revealing than asking which role has the word policy in the title."
      },
      {
        "id": "criteria-and-career-3",
        "question": "How are the review calendars different?",
        "answer": "A public or corporate policy process may bring statutory, planning or decision deadlines. The role might turn a complex analysis into a short memorandum and return to it when an authority changes a scope or rule. An academic or public opinion team might schedule collection, codebook review, analysis and publication differently. If you want to focus on methods, examine what happens between the initial request and the signed-off output: who chooses data, how a correction is recorded and whether the researcher can show substantive uncertainty to the decision maker. If you want public-facing work, ask who briefs the audience and how recommendations are separated from approval. A job that spans both duties may give more variety and require switching between review cycles.\n\nIt can summarize provided material, recalculate a known series or retain standard descriptions of the units. The person responsible still checks whether figures describe the same region, what was covered in a survey, whether classifications changed and which remedy is legally possible. A model can show several scenarios without deciding which policy should be approved. Ask how the organization documents the method, exceptions and authority in a final briefing. You can use public material to test an analytical workflow and show what the tool did. When its output implies support or an outcome without corresponding evidence, leave that claim open and assign it to the reader who can confirm the missing material."
      }
    ],
    "sourceGroups": [
      {
        "id": "tasks",
        "title": "Occupational role evidence",
        "links": [
          {
            "label": "Climate options and policy analysis tasks",
            "href": "https://www.onetonline.org/link/summary/19-2041.01#Tasks",
            "note": "Supports climate policy work and scenarios."
          },
          {
            "label": "Political research duties",
            "href": "https://www.onetonline.org/link/summary/19-3094.00#Tasks",
            "note": "Supports work on political systems, surveys and interpretation."
          },
          {
            "label": "BLS preparation and projections table",
            "href": "https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm",
            "note": "Check the political scientist entry column."
          }
        ]
      },
      {
        "id": "pay",
        "title": "National May 2025 wages by scope",
        "links": [
          {
            "label": "Environmental scientists and specialists parent group",
            "href": "https://data.bls.gov/oesprofile/?major_group=190000&measure=13&occupation=192041&year=2025",
            "note": "Parent occupation 19-2041."
          },
          {
            "label": "Political scientists annual wage profile",
            "href": "https://data.bls.gov/oesprofile/?areas=INDUSTRY%2CSTATE%2CMSA&major_group=190000&measure=13&occupation=193094&year=2025",
            "note": "Occupation 19-3094."
          }
        ]
      },
      {
        "id": "comparison-methods",
        "title": "Inventory boundaries and survey comparability",
        "links": [
          {
            "label": "EPA guidance on organizational boundaries",
            "href": "https://www.epa.gov/climateleadership/determine-organizational-boundaries",
            "note": "Explains which entities and assets an inventory covers."
          },
          {
            "label": "EPA direct and purchased-energy inventory guidance",
            "href": "https://www.epa.gov/climateleadership/scopes-1-and-2-emissions-inventorying-and-guidance",
            "note": "Use for the boundary between direct emissions and purchased energy."
          },
          {
            "label": "AAPOR disclosure standards for survey instruments and recruitment",
            "href": "https://aapor.org/standards-and-ethics/disclosure-standards/",
            "note": "Supports reporting exact wording and survey methods, not the mock figures."
          }
        ]
      },
      {
        "id": "two-state-references",
        "title": "California and New York source examples",
        "links": [
          {
            "label": "California Air Resources Board greenhouse gas inventory",
            "href": "https://ww2.arb.ca.gov/ghg-inventory-data",
            "note": "State inventory work product and methodology series."
          },
          {
            "label": "New York State energy-sector greenhouse gas emissions study",
            "href": "https://www.nyserda.ny.gov/-/media/Project/Nyserda/Files/Publications/Energy-Analysis/25-02-Energy-Sector-GHG-Emissions-under-NYS-Climate-Act-1990-2022-acc.pdf",
            "note": "Energy-sector work product and state rule boundaries."
          }
        ]
      },
      {
        "id": "may25-national-pay-rows",
        "title": "National wage percentiles by published occupation",
        "links": [
          {
            "label": "Environmental scientist parent group",
            "href": "https://www.onetonline.org/link/localwages/19-2041.00",
            "note": "National annual amounts at five published percentiles. Read each occupational group at its stated coverage."
          },
          {
            "label": "Political science occupation",
            "href": "https://www.onetonline.org/link/localwages/19-3094.00",
            "note": "National annual amounts at five published percentiles. Read each occupational group at its stated coverage."
          }
        ]
      }
    ]
  },
  {
    "pairId": "climate-change-policy-analysts-vs-political-scientists",
    "locale": "zh-TW",
    "title": "氣候變遷政策分析人員 vs 政治學研究人員：政策報告需要哪種證據？",
    "description": "對照排放盤查、減緩與調適方案，以及制度、政策參與和民意研究的材料、交件與職涯方向。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "兩個縣市的排放數差很多，簡報又想加上一句民意正在轉向。氣候政策分析人員先查統計是否都含用電、時間及單位。政治學研究人員要查問法、對象和政策事證能否支持變化。想評估減緩與調適方案，可看氣候政策；想研究制度如何運作或意見如何形成，可看政治學研究。",
      "roleA": {
        "badgeTitle": "氣候變遷政策分析人員",
        "riasecLabel": "何倫 前三維 IEC",
        "aliases": "氣候政策分析、調適與減緩方案研究",
        "keywords": "排放盤查、假設、方案建議"
      },
      "roleB": {
        "badgeTitle": "政治學研究人員",
        "riasecLabel": "何倫 前三維 IAE · 檔案碼 IA",
        "aliases": "政治學研究、政策過程研究",
        "keywords": "制度、政策執行、訪談與調查"
      },
      "interviewBoundaryTitle": "面談要問研究和專案分工",
      "interviewBoundaryQuestions": [
        "哪一組會決定排放資料的範圍和情境假設？",
        "研究人員會設計訪談或問卷，還是接手整理既有資料？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 IEC 與 IA。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "政策簡報中的兩條證據路線",
      "summary": "一份著重氣候影響和方案，一份評估制度及行為資料能支持什麼。",
      "ariaLabel": "排放盤查和政治學研究分列，再把證據限制交給政策或專案窗口",
      "leftZoneTitle": "把氣候資料用於方案",
      "leftSteps": [
        {
          "title": "查排放界線",
          "detail": "對照直接、購電及資料年份。"
        },
        {
          "title": "評估備選方向",
          "detail": "核數字用什麼單位，情境依賴哪些條件。"
        },
        {
          "title": "交影響與限制",
          "detail": "寫下可以比較的範圍、未知資料和可執行建議。"
        }
      ],
      "centerZoneTitle": "共用欄位與各自判斷",
      "upperBridge": {
        "title": "交原始資料和假設",
        "line1": "讓相同年份、範圍與單位可以重找。",
        "line2": "把觀察和估計的欄位分開。"
      },
      "lowerBridge": {
        "title": "整理對外文字",
        "line1": "列可引用及仍需佐證的主張。",
        "line2": "哪一項可對外發布由授權人員決定。"
      },
      "rightZoneTitle": "用研究方法檢驗制度與民意",
      "rightSteps": [
        {
          "title": "說明問題",
          "detail": "說清正在研究的對象、時間及政策階段。"
        },
        {
          "title": "查訪談或調查設計",
          "detail": "核問項、抽樣和調查期間是否可比。"
        },
        {
          "title": "列結論侷限",
          "detail": "把觀察結果和制度或行為推論分清。"
        }
      ]
    },
    "matrix": {
      "title": "同樣讀政策，不同的研究工作",
      "summary": "臺大風險中心的中央與地方氣候治理建議書把地方淨零調查用於政策協作。政大選舉研究中心的 TEDS2024-T 則公開標示調查波次、樣本及訪問期間。兩份資料都用問卷，但是前者要回答地方如何落實政策，後者要交代政治問題如何測量。報告之間若問題或抽樣不同，就不能用兩個百分比推論支持程度變化。\n\n展開三列比較作品、時間與轉職。\n\n用同一政策的資料做比較，排放清冊能回答範圍內哪些活動有紀錄，衝擊或調查研究可能回答哪種群體的行為或觀察。兩邊採樣、涵蓋年度與公佈方式都要找原件。研究員可針對報告列出代表的地區或群體、兩種不同解釋和還要補的材料，供政策決定者或委託人覆核。不要把新公布統計直接解讀為法規已生效或措施已達標。\n\n準備職涯轉換時，排放政策選一份有系統邊界的資料，核平台公布的原定義、基期與再編修版本。政治研究可以比較同題調查、地方執行或組織權責差異，清楚寫可推論範圍。研究分工也影響交件時間：資料更新和公開意見各有流程，遇到不同目標時應查聘約要求，確認多久能得到方法覆核及能否做獨立交件。\n\n盤查先核組織或區域的邊界、計算期間、活動種類與對應資料；一個數字說明的是該範圍內的估算。政治研究則依所問問題整理制度、利害關係人、政策文本或訪查材料。議會發言、民調支持度及公開會議紀錄可以幫助研究政策形成，但不是實績減量。環境部減量行動方案各依部門及工作事項說明，也要區分公布目標、執行措施與目前成果。想比較兩個職缺，可從各自最先要交的資料看你的角色是整理政策規畫、算指標、研究社會反應，還是提出建議。\n\n在臺灣可從國家調適行動計畫選水資源或維生基礎設施，對照災防科技中心提供的氣候推估與風險圖資。註記資料版本、暖化情境、圖資尺度和仍待查的地點。若手上的工作是政治研究，另查各級主管機關的分工，留意地方參與證據，並追蹤建議如何轉成計畫。機關的核定權與研究人員的建議分開。",
      "roleAColumn": "氣候與方案評估",
      "roleBColumn": "政治學研究",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "主要提問",
          "roleA": "實施這個方案可能如何影響排放或調適需求？",
          "roleB": "這項行為、制度或政策現象應如何解釋？",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作材料",
          "roleA": "排放報告、活動資料、方案與部門假設。",
          "roleB": "訪談、調查、政策原件和機構紀錄。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "交件",
          "roleA": "可回查估算、假設、風險和選項的政策摘要。",
          "roleB": "研究設計、分析、論文或可重查的研究說明。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "容易誤讀的地方",
          "roleA": "排放範圍與估計方法不同，不能直接比總量。",
          "roleB": "題目、樣本或調查時間不同，不能當同一趨勢。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "作品",
          "roleA": "展示其中一項資料如何改變方案判斷。",
          "roleB": "展示如何檢驗一項制度或公眾參與問題。",
          "defaultVisible": false
        },
        {
          "id": "comparison-6",
          "dimension": "工作時間",
          "roleA": "問報告截止、跨機關或顧問協作。",
          "roleB": "問訪談、樣本整理、寫作與審稿的分派。",
          "defaultVisible": false
        },
        {
          "id": "comparison-7",
          "dimension": "職涯切換",
          "roleA": "可沿用證據整理，再補政治學研究設計和制度。",
          "roleB": "可沿用研究方法，再補排放界線和減緩或調適方案。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "原稿把不同年份和問法合成成長圖",
      "summary": "用紙上例子辨認需要退回的簡報文字。",
      "triggerLabel": "同頁有排放量和意見比例：",
      "triggerBody": "兩地排放含不同項目，兩期調查問法也變動。",
      "triggerCaveat": "要能分別指出各項差異對結論的影響。",
      "rows": [
        {
          "stage": "保留範圍相同的指標",
          "roleLabel": "氣候分析側",
          "tone": "roleA",
          "verifiedFacts": "兩地都列直接排放。",
          "openGaps": "其中一地沒附購電排放。",
          "actionAndApproval": "只報可比項目，要求補其他資料。"
        },
        {
          "stage": "說明調查限制",
          "roleLabel": "政治學研究側",
          "tone": "roleB",
          "verifiedFacts": "兩期調查文字可查。",
          "openGaps": "受訪對象與題目不一致，觀察差不能作趨勢。",
          "actionAndApproval": "附上問卷限制，等研究窗口覆核。"
        }
      ],
      "recoveryAcceptanceTitle": "讓接手人知道可引用到哪裡",
      "recoveryAcceptanceCriteria": "每條主張各有資料來源、年份、範圍與帶條件的結論。",
      "defenseLayerNote": "草案、徵詢或正式文件要分開，各自查生效及適用範圍。"
    },
    "payAndCerts": {
      "title": "臺灣研究職缺的待遇怎麼比",
      "summary": "沒有同口徑的單職薪資資料可由職稱直接比較。",
      "salaryHeading": "比較聘期、補助和研究責任",
      "salaryBody": "這兩個職稱缺少同口徑的臺灣單職薪資。本頁不拿外國職業分類、母職類或不同類型的聘用單來推估臺灣職務差額。\n\n研究機構、校系、顧問或專案委託的任務可以不同。聘期、政府或研究計畫要求、實際雇用身分和交付物，應另外核對。 勞動部表 3 是全體行業依職類分列；專業、科學及技術服務業表只涵蓋該行業。即使職缺在該業，寬職類也無法單獨識別氣候政策分析或政治學研究，兩表均無可直接相減的列。\n\n比較同縣市、職等與聘期，把本薪、外勤、計畫補助及出刊工作換成同一時段。先問職缺是資料整理，或負責模型、研究設計或政策說明，再核是否影響定級。 若職缺分別掛在研究計畫、顧問、學校或機關，應先查實際雇用身分和給付期間。公部門薪級、專案月薪和按件費用不能直接相比。可將每月保障、時數與來源寫在同一欄，出差、出版支援、額外會議、須自付的研習或交通另列。確認工作分級看服務年資、研究能力、文書整理還是可獨立提出政策評估。按同一年內的保障數字比較，若計畫尚未核准續聘，就不要把後續月份算進保底。這樣看得出兩份工作差在報酬、實際工時還是研究責任。",
      "certs": [
        {
          "name": "氣候調適政策分析的任務範圍",
          "officialScope": "氣候變遷署的國家氣候變遷調適行動計畫提供調適工作與分工的政策依據。",
          "workplaceBoundary": "分析職缺可能著重部門指標、研究或計畫執行。聘用、計畫核定與對外發布權責仍依機關文件。",
          "verificationTips": "問用人單位負責哪些調適工作、須具哪類政策或資料訓練，以及誰核可成果。",
          "officialLinks": [
            {
              "label": "氣候變遷署國家氣候變遷調適行動計畫",
              "href": "https://www.cca.gov.tw/information-service/info/3824.html",
              "note": "核對計畫的部門與執行分工。"
            }
          ]
        },
        {
          "name": "政治學研究方法與資料訓練",
          "officialScope": "中央研究院政治研究所方法群組公開調查實驗、因果推論和質性方法等研究方向，並舉辦方法研習。",
          "workplaceBoundary": "研習與研究方向可用於規劃訓練。研究職缺的學位、寫作樣本及資料存取仍依單位規定。",
          "verificationTips": "準備能交代樣本來源和方法限制的資料分析或報告，並核對應徵團隊的實際題目。",
          "officialLinks": [
            {
              "label": "中研院政治學研究方法群組",
              "href": "https://www.ipsas.sinica.edu.tw/%E7%A0%94%E7%A9%B6%E8%A8%88%E7%95%AB%E7%BE%A4%E7%B5%84/%E6%94%BF%E6%B2%BB%E5%AD%B8%E7%A0%94%E7%A9%B6%E6%96%B9%E6%B3%95/",
              "note": "見研究方法與研習範圍。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "面談先問計畫和交件",
      "interviewChecklistQuestions": [
        {
          "label": "資料責任",
          "question": "需要負責估算方式、研究設計或對外說明嗎？"
        },
        {
          "label": "聘期",
          "question": "工作是否隨計畫結束，調查、出差和發表各如何計給付？"
        }
      ]
    },
    "checklist": {
      "title": "選你願意長期處理的證據",
      "summary": "帶一份可重查的作品，再比較辦公、訪談及專案時間。",
      "skillsHeading": "可以呈現的作品",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "一張排放範圍對照表",
          "summary": "列出哪些活動、能源和時點可跨區比較。",
          "interviewQuestions": [
            "誰決定排放盤查及方案假設？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "一頁研究設計",
          "summary": "將問題、抽樣、證據及可用的推論寫在一起。",
          "interviewQuestions": [
            "誰核問卷、受訪資料和公開說法？"
          ]
        }
      ],
      "conditionsHeading": "工作型態",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "跨機關或產業合作",
          "summary": "評估是否喜歡追資料及與專案窗口協調。",
          "interviewQuestions": [
            "遇到統計改版如何更新報告？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "長期研究或短報告",
          "summary": "了解訪談、整理與撰寫之間的比例。",
          "interviewQuestions": [
            "要跑實地訪談，還是分析已提供的問卷或文本？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "報告準備發布時，誰可決定刪除欠缺依據的說法？"
      ],
      "crossTrackNote": "兩種研究都會整理資料，但對應外界現象和可推論的問題不同。",
      "offlinePrintHint": "把自己的一份樣例分成事實、假設、驗收或發表條件。"
    },
    "desktopExercise": {
      "sectionTitle": "五分鐘紙上試做：核兩個不能直接比的圖",
      "summary": "任選氣候或政治學方向。用以下教學資料寫一則附限制的說明。",
      "publicLinks": [
        {
          "label": "氣候政策分析任務",
          "href": "https://www.onetonline.org/link/details/19-2041.01",
          "note": "背景材料，作答只用紙上資料。"
        }
      ],
      "factSummary": "教學表 M7：甲縣直接排放 64 單位、購電 18 單位，乙縣直接排放 81 單位、購電未列。第一期問是否支持方案，有 61% 回答是；第二期問是否支持加費，有 52% 回答是。無完整樣本資料。兩縣直接排放採相同統計期間、定義與方法。\n\n簡報只能刊登有明確範圍的說法，由主持人核准。\n\n複核單先把可比較資料的期間、範圍和方法並列，缺報項目另外登記。購電沒列與購電排放為零是兩回事，不能補零合計。問卷端把兩期題目放在各自百分比旁，支持方案與支持加費不是同一項測量。只記兩個答案比例相差幾個百分點，沒有抽樣及同題資料不能稱為變化趨勢。補件單寫明缺的是哪一份資料，簡報交主持人審認後才可刊。\n\n兩份回覆都要標統計期間、目前可採用的範圍，以及另外需要回查的原件。",
      "taskA": {
        "title": "氣候摘要",
        "instruction": "計算直接排放差、寫總量能否比較及核准人。 列出可比較的直接排放差，寫清共同口徑及缺少哪個數值便不能比較總量。"
      },
      "taskB": {
        "title": "政治學摘要",
        "instruction": "計算比例差幾個百分點，說明情況能否解讀為趨勢及核准人。"
      },
      "rubricTitle": "三項自查",
      "rubricPassRule": "兩項共用和選擇的方向一項都要符合。",
      "rubricItems": [
        "共用：列出本題欠缺可比條件。",
        "共用：簡報由主持人核准。",
        "氣候：求直接排放的差。",
        "政治：算觀察到的百分點差，留住調查限制。"
      ],
      "sampleAnswerA": "兩縣直接排放的統計期間、定義及方法一致，具體起訖未給。81−64＝17，乙較高；乙的購電未列，總量不能比。回查兩縣排放清冊與乙縣購電紀錄。簡報交主持人核准。",
      "sampleAnswerB": "第一期的 61% 問方案，第二期的 52% 問加費，差 9 個百分點。僅能分述兩期答案。回查同題問卷與抽樣紀錄後再談趨勢；刊登由主持人核准。",
      "publicLinksHeading": "職務背景資料：",
      "factSummaryHeading": "政策簡報摘錄：",
      "sampleAnswerALabel": "氣候摘要範例：",
      "sampleAnswerBLabel": "研究摘要範例：",
      "rubricHeading": "每軌自檢：共用項及本軌項",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "下一步找可核對的研究職缺",
      "summary": "依還想釐清的資料、研究或專案責任選一項。",
      "cards": [
        {
          "id": "compare",
          "badge": "找相鄰職務",
          "meta": "研究與政策",
          "tone": "neutral",
          "title": "比較其他政策研究工作",
          "description": "看看另一個職務要負責資料、推論或最後決定。",
          "purposeHint": "在看多個方向時使用",
          "ctaLabel": "查另一組政策研究職務",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "帶面談問題",
          "meta": "工作與授權",
          "tone": "neutral",
          "title": "記下需要核對的研究責任",
          "description": "記住誰負責統計界線、問卷與公開簡報。",
          "purposeHint": "在面談前使用",
          "ctaLabel": "整理政策研究面談提問",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "探索活動",
          "meta": "何倫 60 題",
          "tone": "roleA",
          "title": "比較對不同研究資料的興趣",
          "description": "想想較喜歡盤查、訪談、制度分析或寫方案。",
          "purposeHint": "方向尚未確定時參考",
          "ctaLabel": "探索政策與研究活動偏好",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "工作方式",
          "meta": "專案及研究週期",
          "tone": "roleB",
          "title": "看看合適的研究工作時間",
          "description": "思考報告審閱、跨機關聯繫與資料收集的節奏。",
          "purposeHint": "適合比對真實職缺",
          "ctaLabel": "瞭解政策研究工作方式",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查兩份職務檔案",
      "profileLinks": [
        {
          "label": "氣候變遷政策分析人員工作檔案",
          "href": "/zh-TW/career/jobs/climate-change-policy-analysts"
        },
        {
          "label": "政治學研究人員職務說明",
          "href": "/zh-TW/career/jobs/political-scientists"
        }
      ]
    },
    "faqs": [
      {
        "id": "role",
        "question": "兩邊都寫政策分析，實際差在哪？",
        "answer": "氣候方向偏重排放和方案；政治學研究偏重制度、政策過程或行為解釋。兩份簡報可能共享背景，研究證據不一樣。"
      },
      {
        "id": "pay",
        "question": "如何比較研究職缺的待遇？",
        "answer": "先按同縣市、職等或專案責任，拆固定月薪、聘期、計畫酬金和差旅。氣候端看盤查界線、模型及假設複核是否列入升等；政治研究端看研究設計、問卷查核或撰寫可刊分析是否計入職等。只彙整現成圖表、碰不到原資料與審閱回饋的工作，較難留下獨立交件證據。按保證聘期折年額，再用同樣時數比較，另列外勤、自付費用及未保證獎勵。"
      },
      {
        "id": "entry",
        "question": "對研究機構或顧問的作品要準備什麼？",
        "answer": "氣候方向可做包含盤查界線及選項比較的備忘，政治學可做研究問題、樣本及結論侷限的摘要。"
      },
      {
        "id": "tool",
        "question": "分析工具能判斷兩張圖可以一起用嗎？",
        "answer": "工具能找時間與欄位的疏漏。資料範圍、問卷和適用時期能否對照仍由人員核實。"
      },
      {
        "id": "move",
        "question": "想從政策專案轉政治研究，可以沿用什麼？",
        "answer": "政策文本、證據整理和簡報經驗可用，另外補理論、相關機構制度與研究方法。"
      },
      {
        "id": "authority",
        "question": "分析人員贊成某個方案就是正式核定嗎？",
        "answer": "分析可提供依據與建議。方案仍由有權單位依程序處理並留下決定。"
      },
      {
        "id": "criteria-and-career-2",
        "question": "政治或社會研究背景如何準備一份氣候政策作品？",
        "answer": "找一個可以公開回查的題目。氣候側可依環境部的公開方案劃出部門、政策目標、期間、已有資料與缺漏，另留一欄給需覆核的來源。政治研究側可以以同一題目設計研究問題，用法規、會議紀錄或公眾資料說明利害關係人與制度流程，寫出目前能支持的解釋和仍待核實的假設。兩邊不要拿大量新聞剪貼替代分析，也不要用一份問卷判定方案能減多少排放。看職缺需要哪種成果，就多附一段資料方法及可用範圍讓對方核。\n\n以有公聽會的交通規劃為例。減量資料可能需要列使用範圍、報告期、用電或車流資料與基準年，公共政策研究則可以核過往討論、制度程序、參與者與意見彙整。兩份記錄可能同時有前後期，仍須分清政策生效時程和資料涵蓋期間。若不同團隊用不同年度，先留下出處和比較限制，不合成一個已確認的變化。應徵時可請主管用一次真實交接說明預計由你負責的資料、問卷或圖表，以及誰逐次核稿。希望直接做方法的人，應核是否能接觸資料設計和解釋，或主要負責整併既定指標。跨部門經驗有用的部分是能把不同資料收到同樣可信的程度。"
      },
      {
        "id": "criteria-and-career-3",
        "question": "有做研究的職稱，是否就有政策決定權？",
        "answer": "還要查單位與任務。分析工作可能要準備備忘錄、核資料或做簡報；主管機關、委辦單位、顧問或研究室的提案及審閱流程各有不同。遇到建議與實際決策有差，應看正式審議及核定文件。準備面談時可請對方描述成果交給誰、下一關是內部覆核還是送機關和哪個階段可以表達反證。有些職缺把出席討論和撰寫資料列入職責，但未必要求同一人作最後決定。先知道實際有多少接觸方法和原始資料的時間，再判斷是否適合。\n\n把聘期、底薪、出差、會議或外勤補助、教育訓練及成果用途分欄。項目經費若有截止日，按相同期計算書面可取得的薪資，不把續聘或發表獎勵當保證。政府機關可能依正式聘用規則和職等，顧問案或研究計畫則按實際契約。兩邊還需核早晚會議、外地訪查和在截稿後是否須回應委託。比較薪資之外問第一個可獨立的工作成果，由誰看稿以及能否保留可公開的經驗，才能理解實際成長。"
      }
    ],
    "sourceGroups": [
      {
        "id": "taiwan-public-research-evidence",
        "title": "臺灣政策及政治研究原件",
        "links": [
          {
            "label": "臺大風險中心｜中央與地方氣候治理協作",
            "href": "https://rsprc.ntu.edu.tw/web/news/news_in.jsp?lang=tw&np_id=NP1779766066299",
            "note": "看執行摘要、2025 全國地方淨零治理問卷及附錄一。"
          },
          {
            "label": "政大選舉研究中心｜TEDS2024-T",
            "href": "https://teds.nccu.edu.tw/intro2/super_pages.php?ID=intro11&Sn=199",
            "note": "核各調查波次、有效樣本及訪問起訖日期。"
          }
        ]
      },
      {
        "id": "role",
        "title": "研究與政策分工資料",
        "links": [
          {
            "label": "氣候政策分析職務內容",
            "href": "https://www.onetonline.org/link/details/19-2041.01",
            "note": "職務參考，區分氣候選項、影響及限制。"
          },
          {
            "label": "制度與政治研究任務",
            "href": "https://www.onetonline.org/link/summary/19-3094.00#Tasks",
            "note": "用於研究、訪談和政策活動範圍。"
          }
        ]
      },
      {
        "id": "tw-context",
        "title": "臺灣調查與研究背景",
        "links": [
          {
            "label": "勞動部職類別薪資調查正式報告",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435all.pdf",
            "note": "確認職類與行業別，這兩個細職稱沒有同口徑對照。"
          },
          {
            "label": "勞動部表 3｜全體行業按職類",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "核按職類分列的受僱薪資，未將兩個職稱各列一筆。"
          },
          {
            "label": "勞動部表 15｜專業、科學及技術服務業",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435015.ods",
            "note": "核選定行業的職類範圍，不用相鄰職類推估兩個職缺的差額。"
          }
        ]
      },
      {
        "id": "decision-scope-primary-sources",
        "title": "部門行動方案原文",
        "links": [
          {
            "label": "環境部｜六大部門第三期溫室氣體減量行動方案",
            "href": "https://enews.moenv.gov.tw/moenv-news/zh-tw/News/1868",
            "note": "看行動方案按部門分列的政策、指標與期間。"
          }
        ]
      },
      {
        "id": "tw-adaptation-primary",
        "title": "臺灣調適方案與風險資料",
        "links": [
          {
            "label": "環境部氣候變遷署：國家氣候變遷調適行動計畫",
            "href": "https://www.cca.gov.tw/information-service/info/3824.html",
            "note": "112–115 年調適行動計畫，依領域看行動及治理分工。"
          },
          {
            "label": "氣候變遷因應法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=O0020098",
            "note": "調適專章列各級政府風險評估及調適方案的權責。"
          },
          {
            "label": "國家災害防救科技中心：氣候推估在防災的應用",
            "href": "https://www.ncdr.nat.gov.tw/Page?itemid=26&mid=23",
            "note": "臺灣氣候推估及風險地圖的應用；實作查使用情境及地點尺度。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "data-warehousing-specialists-vs-database-architects",
    "locale": "zh",
    "title": "数据仓库专家 vs 数据库架构师：入职前问清两份交付的归属",
    "description": "月结销售少了一笔退款，先核数仓的取数与回补，再看表结构能否留下可追溯的业务键。数仓工程师交对账、ETL 批次及指标口径。数据库架构师负责主外键、数据约束与迁移方案。报表修订和库结构变更分别验收。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "月结销售少了一笔退款，先核数仓的取数与回补，再看表结构能否留下可追溯的业务键。数仓工程师交对账、ETL 批次及指标口径。数据库架构师负责主外键、数据约束与迁移方案。报表修订和库结构变更分别验收。",
      "roleA": {
        "badgeTitle": "数据仓库专家",
        "riasecLabel": "霍兰德 前三维 CIE · 档案码 CI",
        "aliases": "数据仓库工程师、数仓开发工程师",
        "keywords": "源字段映射、加载对账"
      },
      "roleB": {
        "badgeTitle": "数据库架构师",
        "riasecLabel": "霍兰德 前三维 CIE · 档案码 CI",
        "aliases": "数据库架构师、数据库设计架构师",
        "keywords": "数据建模、设计约束"
      },
      "interviewBoundaryTitle": "入职前问清两份交付的归属",
      "interviewBoundaryQuestions": [
        "哪份原始台账是核对报表的依据？",
        "字段定义改动后由谁通知下游使用方？",
        "第一期上线我应当出示哪份成果？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 CI 与 CI。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "从源台账走到模型定义",
      "summary": "日报演示的是一次交接。仓库团队也会搭可复跑的数据加工流程，架构评审还要说明模型、访问需求和迁移代价。",
      "ariaLabel": "仓库侧 / 架构侧",
      "leftZoneTitle": "仓库侧",
      "leftSteps": [
        {
          "title": "盘点来源",
          "detail": "先列出各来源的主键和可用字段。"
        },
        {
          "title": "映射事件",
          "detail": "按已经确认的粒度组装报表数据，并给对不上的记录加标记。"
        },
        {
          "title": "提交差异",
          "detail": "把控制总额和异常行交给报表负责人。"
        }
      ],
      "centerZoneTitle": "同一张报表的交接",
      "upperBridge": {
        "title": "入仓前的协议",
        "line1": "共同约定一条销售和一条退款各用什么标识。",
        "line2": "业务方确认字段含义，仓库侧验证源端能否提供。"
      },
      "lowerBridge": {
        "title": "出表前的签收",
        "line1": "交给报表负责人一张汇总和一张异常表。",
        "line2": "仍对不上的记录应有跟办人。"
      },
      "rightZoneTitle": "架构侧",
      "rightSteps": [
        {
          "title": "约定粒度",
          "detail": "与业务方约定一行数据代表哪类事件。"
        },
        {
          "title": "定义关系",
          "detail": "说明冲销如何关联原始记录。"
        },
        {
          "title": "交付约束",
          "detail": "在修改定义前列明受影响的数据产品。"
        }
      ]
    },
    "matrix": {
      "title": "两边凭什么说做完了",
      "summary": "沿报表从原账到交付的顺序，比较两边要处理的材料和权限。\n\n先拿消费、订单或业务台账定每条记录的含义，再规划报表是按关闭日期、记账日还是另一个时点统计。仓库工作可以交字段映射、迟到资料处理说明、聚合质量检验和异常；架构工作要维护受多个系统共用的标识、约束及变更依赖。源表发生追记时，应留下统计版次和业务时点，核新报表能否沿用旧的正式解释。\n\n转岗作品不必让面试方操作任何真实系统。可以交两份脱敏材料：一份证明某个汇总可以回到来源和统计口径，另一份说明同一标识被多个应用读取时变更要通知谁、怎样判断已准备好。工具会做转换和发现不符，记录粒度、责任分配与数据可供谁用仍需由相关团队确认。若职位只更新固定报表或只处理简单结构，不一定会接触到上述交件，先核能获得的评审和训练。\n\n先核观察数据、业务定义和原始数据范围。可能是上游到达时间变化、视图汇总范围不同、相同标识多次出现或源与接收的粒度不同。找到问题后再按工作线分配：仓库岗说明缺的期间、分区或记录及影响的指标；架构岗检查该数据与实体、键、约束和依赖是否相符。仅看到屏幕差异不足以证明应该增加字段、改主键或改整张表。能限域说明问题、确定谁具备批准迁移的权责，并保留比对依据，是跨团队的核心技能。\n\n数据仓库先服务一个分析或历史追踪需求，读者要知道一行代表订单、订单项、某日快照还是客户状态。算指标前把业务粒度、到达时点和来源标清。数据库架构师设计跨应用可维护的实体、键、约束和版本变更，让系统能够依照已批准的模型写入和读取。数据库主键要求唯一而非空，外键表达表间引用；分析表是否按来源合并以及历史版本如何存留，还需根据用途决定。面谈时请对方出示去敏的定义卡和改版记录，核新人要解读业务粒度、维护数据来源还是负责关系模型本身。\n\n初级仓库岗位的第一份交件可以是对账明细：将按订单计数与按订单项计数分两栏，列已发布的指标名称、适用时间和源版本。架构侧则需先清楚实体之间能不能一对多，接口改动会被多少系统依赖，承担模型的人交版本变更说明及审阅证据。维护公司报表并非当然需要改数据库，处理写入规则及系统重构也不是数据仓库岗交周报就能代替。读岗位说明时，如果团队请你排查报表变化，问哪个岗位能查源并负责解释历史数据。如果对方关心改表和迁移，可以请他们说明由哪个团队管理回归、审查及上线批准。把实际工具、工作时间和版本变更权限分开核，对转岗更有帮助。\n\n长期负责报表的职位需要能解释修订期，面试可给出月末关账后收到一条撤销怎样进入下一版及如何重现前版的判断；架构端再列要同步的消费端。\n\n在政务数据平台，基础库、主题库和数据目录各有对象；同一份数据可由多个部门共同使用。数仓侧核权威数据源、批次对账与报表时间窗；数据库架构侧核业务键、历史版本、备份和迁移回退约束。当采购要求引入新数据库时，还要把性能与兼容指标、迁移范围和履约验收独立列出，不能拿当前一张报表对平替代。软考数据库系统工程师属于能力评价，覆盖设计、运行、维护数据库与数据仓库，不决定生产权限。",
      "roleAColumn": "仓库侧",
      "roleBColumn": "架构侧",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "输入",
          "roleA": "先列出各来源的主键和可用字段。",
          "roleB": "与业务方约定一行数据代表哪类事件。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "职责",
          "roleA": "用 SQL 处理源表和分析表的转换，交付 ETL 流程、对账结果和异常明细。回补后要能说明本次数据变了什么。",
          "roleB": "在实体关系图中交代键与关联。按访问需求比较索引或分区，记录谁验收迁移以及失败后如何退回原方案。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "权限",
          "roleA": "按已批准的规则校验数据。",
          "roleB": "提出关系定义，并记录有权人员的确认。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "交付",
          "roleA": "把控制总额和异常行交给报表负责人。",
          "roleB": "在修改定义前列明受影响的数据产品。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "风险",
          "roleA": "问批次失败后的补数和值守由谁接，最后由谁接受重跑结果。",
          "roleB": "问设计评审是否包含迁移回退，以及谁确认访问权限和性能验收。",
          "defaultVisible": false
        },
        {
          "id": "wave2-work-skills",
          "dimension": "工作技能",
          "roleA": "愿意跟一条明细跑回原账。",
          "roleB": "能向业务方解释为什么需要两个独立事件键。",
          "defaultVisible": false
        },
        {
          "id": "wave2-employment",
          "dimension": "聘用与工作条件",
          "roleA": "面试时核对负责的载入批次、报表截止点，以及上游何时回补。",
          "roleB": "系统设计工作可能包含迁移窗口、性能验收与访问权移交。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "退款到了，原订单还没对上",
      "summary": "模拟日报截止时点的业务核对。",
      "triggerLabel": "未关差异：",
      "triggerBody": "退款流水里有原订单未核实的记录，直接进日报会改变当天净额。",
      "triggerCaveat": "仅做纸面记录核对。",
      "rows": [
        {
          "stage": "核验入仓",
          "roleLabel": "仓库侧",
          "tone": "roleA",
          "verifiedFacts": "退款行在源流水存在。",
          "openGaps": "原单号仍缺证。",
          "actionAndApproval": "登记异常金额，并让报表负责人了解可能的影响。"
        },
        {
          "stage": "澄清模型",
          "roleLabel": "架构侧",
          "tone": "roleB",
          "verifiedFacts": "每笔退款有独立标识。",
          "openGaps": "一条退款暂时找不到可验证的原销售。",
          "actionAndApproval": "把现行关联规则写清，先找来源补证。"
        }
      ],
      "recoveryAcceptanceTitle": "差异如何交账",
      "recoveryAcceptanceCriteria": "异常、认领人、受影响的报表项目均可回查。",
      "defenseLayerNote": "口径由业务方与架构侧确认，出表决定由报表负责人承担。"
    },
    "payAndCerts": {
      "title": "国内行业工资能说明什么",
      "summary": "同一行业统计只读一次，面试另核岗位薪酬。",
      "salaryHeading": "2025 信息技术行业年均工资",
      "salaryBody": "国家统计局的中国大陆 2025 年信息传输、软件和信息技术服务业年平均工资，城镇非私营单位为人民币 248,752 元，城镇私营单位为人民币 128,166 元。\n\n这两项按单位总体归集，均非两个职业的薪资调查。若职位同落在这个行业，两岗共用相应的背景值。\n\n比较报价时，仓库岗分别问日常对账、补数值守、夜间响应是否纳入固定薪酬。架构岗问模型评审、迁移窗口以及回退决定是否由同一岗位承担，再把固定薪酬和变动部分分开。 同一个美国工资系列只够说明匹配到的数据库架构职业，不是仓库与架构两份可以相减的数字。在中国大陆以实际用人单位的行业及合同所在地各自核对，有些部门设在银行、制造企业或公共服务单位，行业均值与技术职级应分开读。谈薪时核值班、上线上库、出差和数据事故的会后复盘是否计进工时或合同责任。分别列职责里的查源、变更审查、权限管理、项目沟通和文档交付，查看是否真正对应不同职等。",
      "certs": [
        {
          "name": "数据库系统工程师（计算机技术与软件专业技术资格）",
          "officialScope": "湖南工信部门公开的考试说明把数据库设计、实施、运维以及数据仓库纳入能力范围。",
          "workplaceBoundary": "它覆盖数仓与数据库的共同知识。是否负责指标口径、生产模型或迁移批准，由聘用主体书面分工。",
          "verificationTips": "问岗位看重考试资格还是对账样例和可复核的设计交件。",
          "officialLinks": [
            {
              "label": "湖南省工信厅考试说明",
              "href": "https://gxt.hunan.gov.cn/gxt/rkb/zgjs11/zgjs22/202202/t20220210_22479870.html"
            }
          ]
        },
        {
          "name": "华为 HCCDP-GaussDB 厂商认证",
          "officialScope": "华为云将这一工作级认证面向数据库工程师，范围是使用 GaussDB 开展日常工作和维护。",
          "workplaceBoundary": "这是产品能力证明。设计变更是否能发到生产，要看系统所有者的审批和授权。",
          "verificationTips": "先核目标团队是否使用 GaussDB，再问谁审架构决策、迁移与回退。",
          "officialLinks": [
            {
              "label": "华为云 GaussDB 培训认证说明",
              "href": "https://developer.huaweicloud.com/techfield/db.html"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "报价时把职责问实",
      "interviewChecklistQuestions": [
        {
          "label": "盘点来源",
          "question": "负责月末对账是否包含在固定薪酬？"
        },
        {
          "label": "约定粒度",
          "question": "共享模型的维护责任归哪个岗级？"
        }
      ]
    },
    "checklist": {
      "title": "挑一类你想长期交付的工作",
      "summary": "先看源端疑点和定义歧义分别怎么处理。",
      "skillsHeading": "想练的技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "盘点来源",
          "summary": "愿意跟一条明细跑回原账。",
          "interviewQuestions": [
            "哪份原始台账是核对报表的依据？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "约定粒度",
          "summary": "能向业务方解释为什么需要两个独立事件键。",
          "interviewQuestions": [
            "字段定义改动后由谁通知下游使用方？"
          ]
        }
      ],
      "conditionsHeading": "想问的工作条件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "映射事件",
          "summary": "问批次失败后的补数和值守由谁接，最后由谁接受重跑结果。",
          "interviewQuestions": [
            "对账截止前异常由哪个来源团队认领？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "定义关系",
          "summary": "问设计评审是否包含迁移回退，以及谁确认访问权限和性能验收。",
          "interviewQuestions": [
            "模型同步给下游的窗口多长？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "第一期上线我应当出示哪份成果？"
      ],
      "crossTrackNote": "兼岗时请团队逐项说明模型评审和报表对账的时间分布。",
      "offlinePrintHint": "准备一张异常清单或一页模型笔记用于面谈。"
    },
    "desktopExercise": {
      "sectionTitle": "纸面题·没有原单号的退款",
      "summary": "用模拟台账交两项简短成果。",
      "publicLinks": [
        {
          "label": "仓库岗位原始任务",
          "href": "https://www.onetonline.org/link/summary/15-1243.01#Tasks",
          "note": "可核源字段、数据转换及质量相关任务，练习为虚拟。"
        },
        {
          "href": "https://www.postgresql.org/docs/18/ddl-constraints.html",
          "label": "PostgreSQL 18：主键与外键",
          "note": "用原文区分同表记录唯一性和跨表引用关系。练习金额与记录编号来自下列模拟纸面账。"
        }
      ],
      "factSummary": "虚拟台账，6 月 12 日，人民币。销售 S10 为 120 元，S11 为 80 元。退款 T1 为 30 元，原单 S10 已核实。退款 T2 为 20 元，原单未核实。\n\n日报的净额只扣已核实原单的退款，其余单列。源端负责人补原单号，架构侧约定关联字段，仓库侧复核，报表负责人批准发布。\n\n这张台账只含当日两笔销售和两笔退款，没有手续费或其他调整。销售编号与退款编号分列，保留每一条记录的编号。对账单上先列确认金额，再把还不能并入净额的退款写入异常栏。\n\n分开记录销售主键、退款主键和原订单关联键。没有证实的联结只进异常清单，注明退款编号及金额、公示汇总不能把该款算成已经核对。补录关联由源系统负责人确认，不用日期和相同金额猜。提交人把已确认的小计、待核金额和审批人分三行，上游回应后按同一口径再算。",
      "taskA": {
        "title": "算一张日报",
        "instruction": "交一张包含销售总额、已核实净额、待核退款的对账单。指出找谁补什么字段。"
      },
      "taskB": {
        "title": "写字段关系",
        "instruction": "交一条销售、退款和原单的字段关系说明。写出 T2 如何保留，以及谁批准出表。"
      },
      "rubricTitle": "回看两份交件",
      "rubricPassRule": "交件覆盖共用项及自己角色的评分项。仓库侧交对账和补证责任，架构侧交字段关系和发布审批。",
      "rubricItems": [
        "两轨共用：待核退款可识别，单独列出。",
        "仓库侧：算出三个金额，说明要谁补原单。",
        "架构侧：区分两类事件键与关联字段。",
        "架构侧：另说明发布的批准人。"
      ],
      "sampleAnswerA": "销售总额 200 元，已核实净额 170 元，T2 的 20 元待核。请源端负责人补 T2 的原单号。",
      "sampleAnswerB": "销售键用销售单号，退款键用退款号，原单号用于关联。T2 的 20 元保留在待核表，由报表负责人批准出表。",
      "publicLinksHeading": "仓库岗位阅读：",
      "factSummaryHeading": "日报材料与规则：",
      "sampleAnswerALabel": "对账参考：",
      "sampleAnswerBLabel": "关系说明参考：",
      "rubricHeading": "每轨自检：共用项和本轨项",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "把想比较的交付保存下来",
      "summary": "先决定你想找对账责任更清楚还是模型责任更清楚的岗位。",
      "cards": [
        {
          "id": "compare",
          "badge": "对比",
          "meta": "岗位产出",
          "tone": "neutral",
          "title": "继续查数据角色",
          "description": "比较模型、入仓和报表之间更细的分工。",
          "purposeHint": "优先看岗位要提交哪份成果。",
          "ctaLabel": "浏览相邻职业",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作单",
          "meta": "择业笔记",
          "tone": "neutral",
          "title": "记下两个归属问题",
          "description": "把日报和模型审批的接手人记在一起。",
          "purposeHint": "面谈逐条确认。",
          "ctaLabel": "填写比较工作单",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "兴趣",
          "meta": "霍兰德 60 题",
          "tone": "roleA",
          "title": "试一试 CI 对应活动",
          "description": "看自己更有兴趣追来源还是定义数据关系。",
          "purposeHint": "结合两类纸面成果。",
          "ctaLabel": "打开兴趣测评",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "职业测试",
          "meta": "工作风格",
          "tone": "roleB",
          "title": "看清截止时的习惯",
          "description": "观察自己在来源和时间冲突时如何交流。",
          "purposeHint": "用结果补问工作条件。",
          "ctaLabel": "做职业规划与工作方式测试",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "回看两个档案",
      "profileLinks": [
        {
          "label": "仓库侧",
          "href": "/zh/career/jobs/data-warehousing-specialists"
        },
        {
          "label": "架构侧",
          "href": "/zh/career/jobs/database-architects"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "这两个岗位都会做数据建模吗？",
        "answer": "会。仓库端常围绕加载和汇总使用或开发模型。架构端负责建立共用结构以及下游用到的定义。"
      },
      {
        "id": "question-2",
        "question": "国内的两个工资数对应两岗吗？",
        "answer": "先比较本薪、有薪工时、值班、项目奖和支持范围。入仓岗位可核批次对账、定义变更影响及异常追踪是否进入定级；架构岗位可核主外键、模型评审及跨系统验收是否进入职级。只手工补数而不能复核口径，或只画图不跟评审结果，都难证明独立负责。用同城同级的保证月薪和发薪月数算年额，待命、紧急支持、云工具与通勤另列。同一行业代理不能拆成两岗收入。"
      },
      {
        "id": "question-3",
        "question": "出表前谁要对异常负责？",
        "answer": "先问谁做来源核对，再问谁能接受带例外的报表。团队的回答能帮你判断值守和审批边界。"
      },
      {
        "id": "question-4",
        "question": "一个职位可以同时做入仓和架构吗？",
        "answer": "可以。用近期发生过的一次对账和一次模型变更确认工作配比。"
      },
      {
        "id": "question-5",
        "question": "两侧 CI 一样还怎么选？",
        "answer": "可用对账与建模的兴趣做区分，并在面试中核对哪类任务占主要时间。"
      },
      {
        "id": "question-6",
        "question": "面试应重点展示哪类工作？",
        "answer": "用一份可公开说明的对账记录或模型决策，明确自己做过什么、有谁验收。"
      },
      {
        "id": "automation-boundary",
        "question": "哪些仓库和架构工作可以用自动化辅助？",
        "answer": "质量检查可提示失败的批次、缺字段或对账差异。模型测试可检验已定义关系下的样例。权限、字段含义及是否发布报表仍由有权人员决定。"
      },
      {
        "id": "criteria-and-career-3",
        "question": "作品集如何证明做过仓库模型而不只是写查询？",
        "answer": "先对照两个覆盖北京的岗位样本：百度的数据开发岗列数仓建设、数据管道和治理。中电普华的数据库工程岗也有 ETL，并要求交数据库设计和运维文档。标题不同，两处都可能接触入仓。作品集应让面试官看出你实际交了哪份文件。可以用公开的销售、发运或统计资料做一组示范。从同一份来源先制作仓库交件：声明事实表粒度、历史快照或晚到记录的处理、对账规则与可能影响的仪表板。再做架构交件：实体关系图、字段定义、主外键及一项修改会影响的下游。附上一个数据表的来源和版本说明，让评审者能核两份输出不会互相冒充。实际用人方可能把模型、测试与运行支援拆成不同岗位，请核你能承担哪一个交件、是否有实际反馈时间。\n\n分别核数据作业的截止时间及版本审批。仓库岗的节奏可能跟报表发布时间、源数据到达和月末周期有关；架构岗可能跟数据库改版、应用联调和跨系统迁移安排相关。少数岗位要求值班或支持发布，具体时段取决于雇主及项目。找一份职务说明标出有薪准备、监控、复核和发布工作，再查能否补休或计入值班。以同地区、同经验档、同聘期和同负担对比薪资。如果职位名称很高级但只负责运行或填工单，要问何时可以参与真正的数据模型设计。"
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "任务参照与关联边界",
        "links": [
          {
            "label": "仓库岗位原始任务",
            "href": "https://www.onetonline.org/link/summary/15-1243.01#Tasks",
            "note": "可核源字段、数据转换及质量相关任务，练习为虚拟。"
          },
          {
            "label": "数据库设计任务原文",
            "href": "https://www.onetonline.org/link/summary/15-1243.00#Tasks",
            "note": "核数据模型与架构职责条目。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "2025 信息技术行业年均工资",
        "links": [
          {
            "label": "2025 城镇单位工资原表",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "核两类单位的信息技术服务行业对应行。"
          }
        ]
      },
      {
        "id": "worksheet-reference",
        "title": "试做参照的公开原件",
        "links": [
          {
            "href": "https://www.postgresql.org/docs/18/ddl-constraints.html",
            "label": "PostgreSQL 18：主键与外键",
            "note": "用原文区分同表记录唯一性和跨表引用关系。练习金额与记录编号来自下列模拟纸面账。"
          }
        ]
      },
      {
        "id": "market-work-decisions",
        "title": "本地职责与交付出处",
        "links": [
          {
            "label": "百度招聘｜北京数据开发工程师",
            "href": "https://talent.baidu.com/jobs/detail/GRADUATE/291b5b2d-cbe3-4f5d-8435-a63ff55dd182",
            "note": "雇主岗位职责涵盖数仓、数据管道与治理。"
          },
          {
            "label": "北京中电普华｜数据库工程师招聘",
            "href": "https://career.nankai.edu.cn/correcruit/content/id/118925.html",
            "note": "雇主原文由南开大学发布，列北京等地，涵盖数据库设计、ETL 与运行文档。"
          },
          {
            "label": "国务院办公厅｜全国一体化政务大数据体系建设指南",
            "href": "https://yn.mof.gov.cn/tongzhitonggao/202303/t20230316_3872938.htm",
            "note": "基础库与主题库、数据目录、多源对照与血缘分析。"
          },
          {
            "label": "财政部、工信部｜数据库政府采购需求标准",
            "href": "https://m.mof.gov.cn/zcfb/202312/t20231226_3924124.htm",
            "note": "采购需求和履约验收，限适用的政府采购场景。"
          },
          {
            "label": "湖南工信厅｜数据库系统工程师考试说明",
            "href": "https://gxt.hunan.gov.cn/gxt/rkb/zgjs11/zgjs22/202202/t20220210_22479870.html",
            "note": "中级考试列数据库、数据仓库设计运维及能力定位。"
          },
          {
            "label": "福建通信管理局等｜信创数据库迁移竞赛",
            "href": "https://fjca.miit.gov.cn/zwgk/tzgg/art/2026/art_b7bc8b57bae24b8ca83161bade1be603.html",
            "note": "迁移和运行管理的能力样本，适用竞赛项目，不代替职位资格。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "data-warehousing-specialists-vs-database-architects",
    "locale": "en",
    "title": "Data Warehousing Specialist vs. Database Architect: Questions about data ownership",
    "description": "A warehousing specialist maps feeds and proves what landed, while a database architect defines what records mean and how they relate. Ask which role is accountable for the reconciliation and which has authority over a model change.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "A warehousing specialist maps feeds and proves what landed, while a database architect defines what records mean and how they relate. Ask which role is accountable for the reconciliation and which has authority over a model change.",
      "roleA": {
        "badgeTitle": "Data Warehousing Specialists",
        "riasecLabel": "Holland top 3 CIE · profile code CI",
        "aliases": "Warehouse",
        "keywords": "Source mapping, load reconciliation"
      },
      "roleB": {
        "badgeTitle": "Database architect",
        "riasecLabel": "Holland top 3 CIE · profile code CI",
        "aliases": "Architecture",
        "keywords": "Data modeling, schema design"
      },
      "interviewBoundaryTitle": "Questions about data ownership",
      "interviewBoundaryQuestions": [
        "Which source totals must the load match?",
        "Who approves a relationship that affects downstream users?",
        "What work would I present at the first report review?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report CI and CI. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "Where the load meets the model",
      "summary": "The refund is one use case. Warehouses also build reusable loads and own data-quality controls. Architecture reviews include model, workload and migration decisions.",
      "ariaLabel": "Warehouse / Architecture",
      "leftZoneTitle": "Warehouse",
      "leftSteps": [
        {
          "title": "Inventory",
          "detail": "Inventory the identifiers and fields supplied by each source."
        },
        {
          "title": "Map events",
          "detail": "Map events to the approved reporting grain and flag unmatched values."
        },
        {
          "title": "Reconcile",
          "detail": "Send the reporting owner the controls and the exception rows."
        }
      ],
      "centerZoneTitle": "Report handoffs",
      "upperBridge": {
        "title": "Before mapping",
        "line1": "Business and model owners agree on what a row represents.",
        "line2": "Record the key used for each type of event."
      },
      "lowerBridge": {
        "title": "Before sign-off",
        "line1": "The warehouse team gives the reporting owner the control totals.",
        "line2": "The handoff identifies all rows with unconfirmed links."
      },
      "rightZoneTitle": "Architecture",
      "rightSteps": [
        {
          "title": "Set grain",
          "detail": "Agree with users what one stored record represents."
        },
        {
          "title": "Link events",
          "detail": "Describe how adjustments link to the originating transaction."
        },
        {
          "title": "Record design",
          "detail": "Record accepted constraints and list dependent reports before revising them."
        }
      ]
    },
    "matrix": {
      "title": "Outputs behind the same tables",
      "summary": "Use these rows to distinguish creating records from confirming that their totals can be explained.\n\nA stable reporting table and a database design address different questions. In a warehouse, clarify whether a record represents an order, a line or a reporting period, and identify the source events that can revise it. An architect may have to preserve keys, permissions and interfaces shared by applications. When a report moves one row to a new month, begin by comparing the written reporting period and source record before concluding the schema is wrong. Provide the person who approves the definition with evidence from the affected versions.\n\nA portfolio can show work beyond a query. One record might name its grain, show a small reproducible reconciliation and explain what still cannot be counted. A separate design note can map consumers of a shared identifier, describe how its meaning is preserved in a change and list owners who must review it. Test data shared for interviews should be synthetic or authorized. Some warehouse teams also operate architecture and some architect roles are tied to a single application. Inspect the deliverable and its reviewers before assuming that either title grants approval for a data change.\n\nStart by identifying the target measure and checking its observation window. The analyst or warehouse specialist can report what records arrived, how they were grouped and whether the comparison used the same business event and cutoff. An architecture team can check whether the issue points to duplicated identifiers, an incorrect relationship or a version that broke a downstream assumption. Neither conclusion is implied by seeing a blank dashboard cell. A safe next step is to make an evidence note with the definitional difference, sample identifiers, the date of observation and a named owner for further review. This can also reveal the actual job boundary: someone who can only report gaps has a different remit from someone who must design and approve the replacement interface.\n\nA warehouse role builds reliable analytical data around the business events a team measures. It has to explain what a row means, which source it used, which date the report represents and what happens when source records arrive late. A database architect designs an entity or interface that can survive multiple application versions. That means defining the key, how related records refer to it, who may change it and which consumers depend on it. PostgreSQL’s constraint documentation distinguishes primary and foreign keys. The presence of a key does not tell you whether a metric counts shipments, invoices or customers. In an interview, ask to see the last proposed change to a model, who signed it and which team owned the effect on previous reports.\n\nA concrete first deliverable helps sort the postings. An analyst can return a reconciliation that states the business event, the original count, differences by date and missing inputs. An architect can return a reviewed entity model and explain which related clients a changed key affects. One artifact helps interpret an analytical output, and the other helps protect a shared data contract. The same person may contribute to both, particularly in a smaller team. Before assuming a title implies independence, ask who owns the source definitions, which review must happen before a release, and whether a problem in a downstream report requires a data correction or a schema change. The answer tells you where the team expects your judgment.\n\nOracle’s guide distinguishes warehouse load and business intelligence work from the architect’s model and physical design decisions. The guide describes one role taxonomy. Ask an employer if ETL and model ownership belong to separate roles, and request one actual example of a load reconciliation and one schema change record.",
      "roleAColumn": "Warehouse",
      "roleBColumn": "Architecture",
      "expandButtonLabel": "Show 3 more: Typical risk, Skills in use, Employment conditions",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "Starting input",
          "roleA": "Inventory the identifiers and fields supplied by each source.",
          "roleB": "Agree with users what one stored record represents.",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "Core task",
          "roleA": "Build a traceable ETL or ELT flow in SQL where appropriate. Retain failed rows and document how a corrected load will be reconciled.",
          "roleB": "Review the ERD and expected workload. Weigh access paths, indexes or partitioning, and set criteria to accept or back out of a migration.",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "Authority",
          "roleA": "Reconcile under the owner-approved mapping.",
          "roleB": "Propose relationships and document stakeholder approval.",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "Proof of done",
          "roleA": "Send the reporting owner the controls and the exception rows.",
          "roleB": "Record accepted constraints and list dependent reports before revising them.",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "Typical risk",
          "roleA": "For a production support assignment, ask who responds if a scheduled load fails and who accepts a rerun.",
          "roleB": "For a migration role, ask who reviews access requirements, tests the new design, and decides whether to revert.",
          "defaultVisible": false
        },
        {
          "id": "wave2-work-skills",
          "dimension": "Skills in use",
          "roleA": "Tie a discrepancy back to a source event.",
          "roleB": "Explain a key choice with examples of records it will join.",
          "defaultVisible": false
        },
        {
          "id": "wave2-employment",
          "dimension": "Employment conditions",
          "roleA": "Owning scheduled loads can entail incident coverage tied to reporting cutoffs and source-system response times.",
          "roleB": "Ask whether architecture includes a migration window, a performance acceptance gate and review of access boundaries.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "A credit arrives without an order reference",
      "summary": "Walk through one discrepancy before the daily report goes out.",
      "triggerLabel": "Open adjustment: ",
      "triggerBody": "An adjustment appears in the refund feed without a verified link to the originating sale.",
      "triggerCaveat": "This is a practice reporting review using printed records.",
      "rows": [
        {
          "stage": "Load review",
          "roleLabel": "Warehouse",
          "tone": "roleA",
          "verifiedFacts": "The event is present in the source file.",
          "openGaps": "No original order is confirmed.",
          "actionAndApproval": "List it in the controls sent to the reporting owner."
        },
        {
          "stage": "Model review",
          "roleLabel": "Architecture",
          "tone": "roleB",
          "verifiedFacts": "The approved model gives every adjustment its own ID.",
          "openGaps": "The missing linkage still needs evidence.",
          "actionAndApproval": "Ask the source owner for the original reference and document the current join rule."
        }
      ],
      "recoveryAcceptanceTitle": "Close the daily report item",
      "recoveryAcceptanceCriteria": "State which amount is open, who can resolve it and what total remains affected.",
      "defenseLayerNote": "A model decision establishes meaning. The reporting owner accepts the proposed cutoff treatment."
    },
    "payAndCerts": {
      "title": "One observation behind two wage references",
      "summary": "The reporting specialty uses a broader occupation as its benchmark.",
      "salaryHeading": "U.S. annual median, May 2025",
      "salaryBody": "U.S. May 2025 OEWS gives Database Architects (SOC 15-1243) an annual median of $139,500. In order from the 10th to the 90th percentile (10th, 25th, 50th, 75th, 90th), the May 2025 national annual rows are Database architect occupation including the warehousing cross-reference: $86,240, $109,370, $139,500, $169,290, $204,000.\n\nThe warehousing profile borrows the same broader series. It does not supply a separate warehousing specialist median. The figure describes wages for employees covered by OEWS, so ask about pay for the job you are offered and its actual location.\n\nFor two offers, check whether the warehouse assignment includes responding to failed loads outside business hours. For the architect offer, ask whether a separate team owns migration acceptance and backout decisions. Compare base pay with on-call or deployment compensation itemized separately. If the two job descriptions use different levels, map their responsibilities before comparing base pay. A warehouse contract might price a scheduled collection, incident coverage or a daily published table. An architecture role might be held responsible for design reviews, compatibility decisions and client rollout. Those conditions matter to workload even when pay is fixed. Put written vacation, paid training and employer obligations next to rate and guaranteed hours. Review the size of an offer’s variable element separately from the national wage distribution. A parent market estimate does not say which person will earn a higher pay grade after a move.",
      "certs": [
        {
          "name": "Fabric Data Engineer Associate (DP-700)",
          "officialScope": "Microsoft assesses ingestion, transformation, management and monitoring of analytics solutions in Fabric.",
          "workplaceBoundary": "Use this as evidence of product skills if the warehouse job uses Fabric. Ask who approves metric changes and validates backfills.",
          "verificationTips": "Bring a sample that exposes source lineage and failed rows, then ask who can authorize a refresh.",
          "officialLinks": [
            {
              "label": "Microsoft Learn DP-700 skills",
              "href": "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-700"
            }
          ]
        },
        {
          "name": "Google Cloud Professional Cloud Database Engineer",
          "officialScope": "Google Cloud assesses database design, migration, availability and deployment within its platform. It publishes experience recommendations.",
          "workplaceBoundary": "This is a platform credential. Model acceptance, migration windows and production deployment are organizational decisions.",
          "verificationTips": "Ask who owns the data model and who signs off on a migration or rollback.",
          "officialLinks": [
            {
              "label": "Google Cloud exam scope",
              "href": "https://cloud.google.com/learn/certification/cloud-database-engineer"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Ask about data scope",
      "interviewChecklistQuestions": [
        {
          "label": "Inventory",
          "question": "Does the job description separate load quality from the base salary band?"
        },
        {
          "label": "Set grain",
          "question": "What ownership of shared schemas is included in this offer?"
        }
      ]
    },
    "checklist": {
      "title": "Pick the kind of handoff you want to own",
      "summary": "Mark the skills and working conditions you would ask about.",
      "skillsHeading": "Skills to try",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "Inventory",
          "summary": "Tie a discrepancy back to a source event.",
          "interviewQuestions": [
            "Which source totals must the load match?"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "Set grain",
          "summary": "Explain a key choice with examples of records it will join.",
          "interviewQuestions": [
            "Who approves a relationship that affects downstream users?"
          ]
        }
      ],
      "conditionsHeading": "Conditions to check",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "Map events",
          "summary": "For a production support assignment, ask who responds if a scheduled load fails and who accepts a rerun.",
          "interviewQuestions": [
            "How much notice do you have when a file arrives late?"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "Link events",
          "summary": "For a migration role, ask who reviews access requirements, tests the new design, and decides whether to revert.",
          "interviewQuestions": [
            "Who speaks for downstream teams at design review?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "What work would I present at the first report review?"
      ],
      "crossTrackNote": "For a hybrid opening, obtain one example of model sign-off and one of load acceptance.",
      "offlinePrintHint": "Take a short de-identified control note or model decision to the interview."
    },
    "desktopExercise": {
      "sectionTitle": "Paper exercise · the unlinked refund",
      "summary": "Work from the printed figures with no system access.",
      "publicLinks": [
        {
          "label": "Warehouse work activities",
          "href": "https://www.onetonline.org/link/summary/15-1243.01#Tasks",
          "note": "Occupational task reference. The ledger below is for practice."
        },
        {
          "href": "https://www.postgresql.org/docs/18/ddl-constraints.html",
          "label": "PostgreSQL 18: primary and foreign keys",
          "note": "Sections 5.5.4–5.5.5 distinguish unique row identity and a reference to another table. All amounts and IDs below are practice data."
        }
      ],
      "factSummary": "Practice sales ledger, 12 June, USD. Sales O10=$120 and O11=$80. Refund R1=$30 has verified original order O10. Refund R2=$20 has no verified original order.\n\nThe report subtracts only verified linked refunds. It lists the rest separately. The source owner supplies a missing original order ID. The architect documents the approved link field, the warehouse worker rechecks the totals, and the reporting owner approves release.\n\nThe ledger represents two tables for one reporting day: sales and refunds. Each sale and each refund carries its own identifier. There are no fees or adjustments beyond the listed rows. Document the total for the listed sales only. For the exception, distinguish the known refund identifier and amount from the original sale, which is still unconfirmed. Use separate lines for the confirmed number and the exception, so the reporting editor can see whether publication would include the unresolved item. Label every amount with its unit.",
      "taskA": {
        "title": "Check the report",
        "instruction": "Give gross sales, confirmed net and the open amount. Name the missing field and who must provide it."
      },
      "taskB": {
        "title": "Define the relationship",
        "instruction": "Name the sale key, refund key and link field. Decide how to keep R2 visible under the rule, and name the release approver."
      },
      "rubricTitle": "Check the worksheets",
      "rubricPassRule": "Meet the shared check and the items for your track. The warehouse note explains reconciliation; the model note defines the link and identifies who may release the report.",
      "rubricItems": [
        "Both: keep the open refund identifiable and separate.",
        "Warehouse only: reconcile gross, confirmed net and the open amount, with the source owner to contact.",
        "Architecture only: describe distinct event keys and the linking field.",
        "Architecture only: name the release approver."
      ],
      "sampleAnswerA": "Gross $200, confirmed net $170 after R1, and $20 remains open. The source owner must provide R2's original order ID.",
      "sampleAnswerB": "Order ID and refund ID identify distinct events. Original order ID links them. List R2 as an open $20 exception until the original order is verified. The reporting owner approves release.",
      "publicLinksHeading": "Warehouse task reading: ",
      "factSummaryHeading": "Ledger and responsibilities: ",
      "sampleAnswerALabel": "Example reconciliation: ",
      "sampleAnswerBLabel": "Sample model note: ",
      "rubricHeading": "Check the load report or the warehouse decision",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "Explore the two data tracks",
      "summary": "Choose a work sample before comparing more jobs.",
      "cards": [
        {
          "id": "compare",
          "badge": "Compare",
          "meta": "Work products",
          "tone": "neutral",
          "title": "Find nearby data roles",
          "description": "Compare jobs that split report and schema ownership.",
          "purposeHint": "Look for a deliverable you can discuss.",
          "ctaLabel": "Browse comparisons",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Worksheet",
          "meta": "Decision notes",
          "tone": "neutral",
          "title": "Save two ownership questions",
          "description": "Keep a record of who checks a load and who approves a definition.",
          "purposeHint": "Take the questions to a data team interview.",
          "ctaLabel": "Save a note",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "RIASEC",
          "meta": "Holland 60 items",
          "tone": "roleA",
          "title": "Explore CI in data work",
          "description": "Reflect on the appeal of tracing events and defining relationships.",
          "purposeHint": "Choose one activity to try on paper.",
          "ctaLabel": "Open interest test",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Career test",
          "meta": "Work style",
          "tone": "roleB",
          "title": "Reflect on cutoff decisions",
          "description": "Consider how you communicate a reporting risk.",
          "purposeHint": "Use feedback to refine the questions you ask.",
          "ctaLabel": "Take the career and work style test",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "View the two profiles",
      "profileLinks": [
        {
          "label": "Warehouse",
          "href": "/en/career/jobs/data-warehousing-specialists"
        },
        {
          "label": "Architecture",
          "href": "/en/career/jobs/database-architects"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "Do both roles model data?",
        "answer": "Yes. A warehousing specialist uses or develops models for loading and analysis. The architect owns or proposes how shared data is structured.\n\nO*NET provides separate California and New York wage rows for SOC 15-1243. Read each as the relevant state’s employer sample. These local rows still cannot provide a separate warehouse-specialist wage."
      },
      {
        "id": "question-2",
        "question": "Is there a separate U.S. warehousing median?",
        "answer": "Compare base pay, guaranteed hours, on-call stipends and delivery awards at the same location and grade. A warehouse grade may credit ownership of reconciliation and follow-up with source owners. An architecture grade may credit model reviews, key decisions and cross-system acceptance. Manual patching without permission to investigate or diagram production without review gives less evidence for advancing in either direction. Annualize the guaranteed compensation before modeling incident or migration coverage. Keep paid and unpaid response time separate. The published U.S. category cannot establish an earnings gap within the shared parent."
      },
      {
        "id": "question-3",
        "question": "Who owns the reconciliation?",
        "answer": "Ask whether the warehouse team signs off on the report controls or hands them to a reporting owner for acceptance."
      },
      {
        "id": "question-4",
        "question": "Can one hire do both jobs?",
        "answer": "Yes. Confirm the time split and who can approve changes that affect downstream teams."
      },
      {
        "id": "question-5",
        "question": "Can the interest profile distinguish the two tracks?",
        "answer": "No. Both profiles show CI, and the contrast comes from the work products."
      },
      {
        "id": "question-6",
        "question": "What is a useful interview example?",
        "answer": "Bring a compact example of an investigated data discrepancy or an approved design decision and describe the part you owned.\n\nFor a warehousing interview, use a common business event to demonstrate what arrives, what metric is published and how a cutoff changes what belongs in the report. A good reconciliation leaves the source count intact and documents approved adjustments. For a database architecture interview, specify the parties that depend on the model, and name the change that would require their review. Describe how the proposed change preserves existing records and give the evidence that would let a reviewer accept the new data relationship. The reader should be able to verify from the materials why the example is analytic work on one side and model stewardship on the other."
      },
      {
        "id": "automation-boundary",
        "question": "Where can automation support the two roles?",
        "answer": "A scheduled check can flag failed loads or source-total discrepancies. A test can also show whether a proposed model handles sample records. People still have to approve changes to source mappings, data-use permissions and reports."
      },
      {
        "id": "criteria-and-career-3",
        "question": "Which portfolio deliverable helps a manager distinguish warehousing skills from architecture?",
        "answer": "Use a data set you can share. For the warehouse job, state the grain and write a small reconciliation between a source event count and a published measure. Show how a late record affects only the reports within its scope, and document what evidence justifies any correction. For database architecture, draw the entities, state the relationships and constraints, and explain how a version change would affect clients. Include one decision table that shows what would stay compatible and when a consumer must update. Do not put real credentials, customer data or production records in the application. A second person should be able to explain the difference between checking an output as an analyst and preserving a shared contract as an architect.\n\nA large part of the actual job may be determined by the review calendar. Warehousing and reporting teams may handle morning refresh, financial close or periodic source reconciliation. A data architecture role may attend release reviews, own part of a migration plan or work with applications that must keep operating while a model changes. Ask what the routine exception queue looks like, who approves work outside business hours and which change you can make without another team. Separate guaranteed pay from bonuses or after-hours schedules. Also ask whether your job will define models or maintain a system that already has one. Tools and salary titles cannot reveal that allocation of responsibilities on their own."
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "Occupational tasks for warehouses and models",
        "links": [
          {
            "label": "Warehouse work activities",
            "href": "https://www.onetonline.org/link/summary/15-1243.01#Tasks",
            "note": "Occupational task reference. The ledger below is simulated."
          },
          {
            "label": "Architect work activities",
            "href": "https://www.onetonline.org/link/summary/15-1243.00#Tasks",
            "note": "See design and modeling responsibilities."
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "U.S. annual median, May 2025",
        "links": [
          {
            "label": "May 2025 national series for 15-1243",
            "href": "https://data.bls.gov/oesprofile/?year=2025&major_group=150000&occupation=151243&measure=13",
            "note": "The national annual median referenced by both profiles."
          }
        ]
      },
      {
        "id": "worksheet-reference",
        "title": "Public reference for the exercise",
        "links": [
          {
            "href": "https://www.postgresql.org/docs/18/ddl-constraints.html",
            "label": "PostgreSQL 18: primary and foreign keys",
            "note": "Sections 5.5.4–5.5.5 distinguish unique row identity and a reference to another table. All amounts and IDs below are practice data."
          }
        ]
      },
      {
        "id": "decision-scope-primary-sources",
        "title": "Scope of source and model",
        "links": [
          {
            "label": "PostgreSQL 18 documentation: database views",
            "href": "https://www.postgresql.org/docs/18/sql-createview.html",
            "note": "Contrast stored relation definition with a virtual view; metric semantics require a separate contract."
          }
        ]
      },
      {
        "id": "two-state-references",
        "title": "California and New York source examples",
        "links": [
          {
            "label": "O*NET database architect wages in California",
            "href": "https://www.onetonline.org/link/localwages/15-1243.00?st=CA",
            "note": "State wage distribution for SOC 15-1243, not warehousing-only data."
          },
          {
            "label": "O*NET database architect wages in New York",
            "href": "https://www.onetonline.org/link/localwages/15-1243.00?st=NY",
            "note": "State wage distribution for SOC 15-1243, not warehousing-only data."
          }
        ]
      },
      {
        "id": "may25-national-pay-rows",
        "title": "National wage percentiles by published occupation",
        "links": [
          {
            "label": "Database architect occupation including the warehousing cross-reference",
            "href": "https://www.onetonline.org/link/localwages/15-1243.00",
            "note": "National annual amounts at five published percentiles. Read each occupational group at its stated coverage."
          }
        ]
      },
      {
        "id": "career-market-workflow",
        "title": "Data warehouse and database architecture practice",
        "links": [
          {
            "label": "Oracle technical white paper, Distinct DBA Roles",
            "href": "https://www.oracle.com/a/ocom/docs/engineered-systems/exadata/dsc-adb-disrupts-outsourcing.pdf",
            "note": "Page 4 compares Database Architect and Data Warehouse DBA. Titles in the paper overlap with the comparison but are not a payroll classification."
          }
        ]
      }
    ]
  },
  {
    "pairId": "data-warehousing-specialists-vs-database-architects",
    "locale": "zh-TW",
    "title": "資料倉儲工程師 vs 資料庫架構師：面試先問資料責任歸屬",
    "description": "報表多出一筆退款，先查出了哪一步。資料倉儲工程師把金額對回來源並留排除依據，資料庫架構師釐清訂單和退款各是一筆什麼紀錄。面談時問誰能核准這筆數字從哪張表納入。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "報表多出一筆退款，先查出了哪一步。資料倉儲工程師把金額對回來源並留排除依據，資料庫架構師釐清訂單和退款各是一筆什麼紀錄。面談時問誰能核准這筆數字從哪張表納入。",
      "roleA": {
        "badgeTitle": "資料倉儲工程師",
        "riasecLabel": "何倫 前三維 CIE · 檔案碼 CI",
        "aliases": "倉儲端",
        "keywords": "來源對照、載入核帳"
      },
      "roleB": {
        "badgeTitle": "資料庫架構師",
        "riasecLabel": "何倫 前三維 CIE · 檔案碼 CI",
        "aliases": "架構端",
        "keywords": "資料建模、設計規範"
      },
      "interviewBoundaryTitle": "面試先問資料責任歸屬",
      "interviewBoundaryQuestions": [
        "結帳時要對哪一份匯出檔？",
        "共用欄位改版時由誰聯繫使用單位？",
        "上工第一個月會參加哪一種驗收？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 CI 與 CI。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "日報欄位的兩條工作線",
      "summary": "日報只是交接例子。倉儲交付也會包括可重跑的轉換流程與品質紀錄；架構交付涵蓋資料模型、存取方式與遷移。",
      "ariaLabel": "倉儲端 / 架構端",
      "leftZoneTitle": "倉儲端",
      "leftSteps": [
        {
          "title": "盤點來源",
          "detail": "盤點各來源的識別碼與可用欄位。"
        },
        {
          "title": "安排對照",
          "detail": "依已確認的資料粒度整理報表，標示無法對上的明細。"
        },
        {
          "title": "送交對帳",
          "detail": "把彙總對帳結果和例外明細交給報表負責人。"
        }
      ],
      "centerZoneTitle": "資料交接點",
      "upperBridge": {
        "title": "進倉前會合",
        "line1": "跟業務端約定銷售、退款各自的紀錄單位。",
        "line2": "來源需能提供可辨識的交易欄位。"
      },
      "lowerBridge": {
        "title": "日報交付前",
        "line1": "把已核清的金額與待確認的列分開。",
        "line2": "未達核對條件時，保留可追查的交接紀錄。"
      },
      "rightZoneTitle": "架構端",
      "rightSteps": [
        {
          "title": "定義粒度",
          "detail": "先和業務單位說清楚每筆紀錄代表什麼。"
        },
        {
          "title": "畫出關聯",
          "detail": "說明退款應如何連回原始交易。"
        },
        {
          "title": "確認變更",
          "detail": "交接關聯限制及受變更影響的報表。"
        }
      ]
    },
    "matrix": {
      "title": "交件會被查哪些事",
      "summary": "從來源檔到資料表，兩邊要交付的證明不同。\n\n先核代表的是一張單、一項商品，還是一段期間的彙總，再查報表涉及交易日、轉入日或帳務截止。資料倉儲人員可維護欄位來源、更新與例外記錄，說明哪些需入下一期；架構端要釐清主鍵、跨服務相依、權限以及結構版本。看見表數和報表數值不合時，先核兩者的範圍，別把其中一個定義當自然正確。\n\n面試作品不用帶真實客戶報表。可以自己造一小組材料，展示一份匯入與對帳說明和一份影響判讀。倉儲較能指出資料如何從來源入倉，架構較能說明共用欄位改變會影響多少讀取方。用白紙列收件人、回覆時點、誰可確認口徑、誰核權限。若職缺只做定期報表或依既定設計修資料，問是否能透過專案實際觀察上述決策及後續覆核。\n\n先確認原來在看交易、出貨還是已結算件數，再查期間、更新批次及來源範圍。資料倉儲可標核得到多少原件、哪些晚到、觀察到的差屬於哪一層。架構側可核主鍵、關聯或版本依賴，必要時先讓資料權責人決定是否需變更。在根據還沒齊之前，來自匯出的少一筆不足以支持改模型。應徵時可解釋你會留下來源、查核時間、採用的定義和待處理報告。讓後續的人能看到哪些事已定案，哪些只是提出的可能解釋。\n\n資料倉儲先確定報表在看什麼事件、每筆資料代表什麼，以及用哪個期間或切點。網頁交易、出貨、收款看似同一業務，各資料可能有不同粒度。資料庫架構先按應用需求定義實體、主鍵、外鍵與欄位，讓依賴端可以穩定讀寫及改版。PostgreSQL 的約束文件可用來核主鍵和欄位關聯語意，不能從資料庫約束推出營運指標如何定義。面談時可請對方拿一份可公開的欄位說明，看新人是要解釋資料來歷、做數字對帳，還是要設計跨應用使用的契約。\n\n一個初任倉儲工作可先做對帳：訂單、訂單明細和每日快照分開列，一併寫資料截止點與使用它的報表。架構工作可從應用需求和實體關聯圖開始，別只寫新欄位，要能說明和其他表的關係、系統使用端及相容時間。維護資料來源與審查跨系統設計都需要溝通，兩種工作留下的成果不同。找職缺時，如果工作偏差異排查，就核你能否看來源與調整定義；若工作寫資料模型，確認是否可以參加設計討論、維護版本依賴和核結構移轉。小型單位也會有交叉分工，但可以請對方拿一段常見的交接看不同決定由誰負責。如果所有權都在外包端，先問你是否會有機會回查及說明。\n\n用一個月底後才收到更正的案例面談，將業務發生日、財務截止及新版報表產出時間分開。資料倉儲側要能說明何期計入以及如何復算，架構側要能說明共用欄位與相依服務是否必須變更。確認各自有權核可的窗口，再決定需補事實、改說明或另開設計。\n\n勞動部 iCAP 大資料架構開發人員基準把資料庫方案及倉儲、資料湖設計列在架構工作，同時也列來源整合的任務。用這份臺灣職能基準比對雇主的分工時，應問哪些工作會同時落在一人，哪些資料對照或模型設計另有複核人。這份基準不能拆出統計表中的兩個個別職稱。\n\n教育部 UCAN 的巨量資料分析職涯途徑同時列出資料倉儲專員與資料庫架構師。拿到職缺時，把載入與對帳表、資料關聯與移轉驗收逐項問清楚；若一份聘書要求兩類交付，再問誰複核退款例外，誰同意資料結構變更。",
      "roleAColumn": "倉儲端",
      "roleBColumn": "架構端",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "來源",
          "roleA": "盤點各來源的識別碼與可用欄位。",
          "roleB": "先和業務單位說清楚每筆紀錄代表什麼。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "核心分工",
          "roleA": "用 SQL 整理來源與分析表的轉換，交付 ETL 流程、載入品質紀錄及差異清單。補資料後留下可回查的彙總變動。",
          "roleB": "在實體關聯圖記下鍵值與關聯，評估索引或分割配置，訂出遷移的驗收和回復條件。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "權限",
          "roleA": "按核定規則驗證彙總資料。",
          "roleB": "提出關聯定義並記下業務端核可內容。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "驗收件",
          "roleA": "把彙總對帳結果和例外明細交給報表負責人。",
          "roleB": "交接關聯限制及受變更影響的報表。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "限制",
          "roleA": "確認批次失敗由誰值班、補登資料，以及如何驗收重跑結果。",
          "roleB": "確認遷移、復原及資料存取規範是否由同一人審核。",
          "defaultVisible": false
        },
        {
          "id": "wave2-work-skills",
          "dimension": "工作技能",
          "roleA": "能把發現的差異回查到來源明細。",
          "roleB": "能向產品或營運人員解釋欄位定義。",
          "defaultVisible": false
        },
        {
          "id": "wave2-employment",
          "dimension": "任用與工作條件",
          "roleA": "負責固定載入的人要核報表截止時間、值班及上游資料的回應時限。",
          "roleB": "架構交件可包含遷移窗口、效能驗收和正式的存取權限交接。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "日報快發了，退款缺原單",
      "summary": "用虛擬明細評估是否可把退款併入當日淨額。",
      "triggerLabel": "待查原單：",
      "triggerBody": "一筆退款已進來源檔，原交易識別碼還沒核實。",
      "triggerCaveat": "案例僅用紙本資料。",
      "rows": [
        {
          "stage": "資料驗收",
          "roleLabel": "倉儲端",
          "tone": "roleA",
          "verifiedFacts": "退款確實出現在原始匯出檔。",
          "openGaps": "目前不能確定對應訂單。",
          "actionAndApproval": "把差異列在待查表，讓發報表的人知道。"
        },
        {
          "stage": "模型審查",
          "roleLabel": "架構端",
          "tone": "roleB",
          "verifiedFacts": "資料模型為每筆退款保留獨立識別碼。",
          "openGaps": "這一筆的原單來源仍不明。",
          "actionAndApproval": "把現行關聯方式及需要補的欄位寫給資料提供單位。"
        }
      ],
      "recoveryAcceptanceTitle": "日報交件前要能查回",
      "recoveryAcceptanceCriteria": "待查金額、聯絡窗口與淨額影響均清楚。",
      "defenseLayerNote": "架構端說明關聯定義，由報表負責人決定當日發布方式。"
    },
    "payAndCerts": {
      "title": "職缺薪資先認清統計範圍",
      "summary": "用本地職類表當背景，再核兩份職缺的實際內容。",
      "salaryHeading": "臺灣職類表與個別職缺的界線",
      "salaryBody": "勞動部職類別薪資調查表 3 的「資訊及通訊專業人員」含系統分析、程式設計、資料庫及網路專業人員。民國 114 年 7 月平均經常性薪資為新臺幣 75,442 元，113 年全年平均薪資所得 121.3 萬元。資料以全時受僱者為範圍。\n\n表 12 同職類在電腦程式設計、諮詢及相關服務業為 75,138 元與 112.0 萬元，資訊服務業為 104,790 元與 150.2 萬元。細到行業後，職類仍然合併，表內沒有分列資料倉儲專員及資料庫架構師，數值不能當成兩職各自待遇。\n\n比較職缺時，先對齊同地區同職等的底薪與有薪工時，再查夜間值班、專案獎金及遷移上線的權責。若寫明「平台維護」，請確認是否能參與來源追溯、模型設計與審查，而非只有照表值班。 若是銀行、電商、資訊服務公司或其他雇主，把雇用行業與工作人員類別分開，再核哪張表符合。上線值勤、支援夜間批次、關帳加班與跨據點訓練各有工時和給付問題。先列書面保證的給付，再從同縣市、職等、年資及責任範圍一樣的職缺選對照。若升檔需要主責資料來歷、轉換審查或設計說明，面談可問會看哪些工作樣本和誰批准。實際工時、專案津貼、交通與考證費也一起折算。",
      "certs": [
        {
          "name": "Fabric 資料工程認證（DP-700）",
          "officialScope": "Microsoft 的測驗範圍涵蓋 Fabric 的資料擷取、轉換、分析方案管理及監控。",
          "workplaceBoundary": "可證明特定工具能力。資料回補的範圍與對帳結果仍由團隊依權責覆核。",
          "verificationTips": "問公司是否使用 Fabric，並帶一份能回查來源及異常列的交件。",
          "officialLinks": [
            {
              "label": "Microsoft Learn DP-700 學習指南",
              "href": "https://learn.microsoft.com/zh-tw/credentials/certifications/resources/study-guides/dp-700"
            }
          ]
        },
        {
          "name": "Google Cloud 專業資料庫工程師認證",
          "officialScope": "原廠測驗涵蓋雲端資料庫設計、遷移、部署與管理。原廠另列建議實務經歷。",
          "workplaceBoundary": "原廠認證證明特定平台能力。資料模型、正式環境上線和回復舊版各有權責人。",
          "verificationTips": "問聘書負責的是模型設計還是平台維運，以及誰核准正式環境的遷移。",
          "officialLinks": [
            {
              "label": "Google Cloud 資料庫工程師認證",
              "href": "https://cloud.google.com/learn/certification/cloud-database-engineer?hl=zh-tw"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "面談時核實任務",
      "interviewChecklistQuestions": [
        {
          "label": "盤點來源",
          "question": "月底對帳的支援責任是否納入職級？"
        },
        {
          "label": "定義粒度",
          "question": "表結構的變更誰需要核准？"
        }
      ]
    },
    "checklist": {
      "title": "找出自己想做的交付",
      "summary": "用報表、模型兩種工作成果評估職務。",
      "skillsHeading": "適合試的技能",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "盤點來源",
          "summary": "能把發現的差異回查到來源明細。",
          "interviewQuestions": [
            "結帳時要對哪一份匯出檔？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "定義粒度",
          "summary": "能向產品或營運人員解釋欄位定義。",
          "interviewQuestions": [
            "共用欄位改版時由誰聯繫使用單位？"
          ]
        }
      ],
      "conditionsHeading": "可向雇主確認的條件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "安排對照",
          "summary": "確認批次失敗由誰值班、補登資料，以及如何驗收重跑結果。",
          "interviewQuestions": [
            "有異常明細時，來源負責人多久能回覆？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "畫出關聯",
          "summary": "確認遷移、復原及資料存取規範是否由同一人審核。",
          "interviewQuestions": [
            "共用模型改版前有多少溝通時間？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "上工第一個月會參加哪一種驗收？"
      ],
      "crossTrackNote": "倉儲與架構兼任時，請把載入及對帳、資料平台值守、模型設計、遷移驗收分開估時間。",
      "offlinePrintHint": "面談帶一份去識別化的對帳筆記或設計紀錄。"
    },
    "desktopExercise": {
      "sectionTitle": "紙上試做：原單待查的退款",
      "summary": "只用模擬明細完成兩張短交件。",
      "publicLinks": [
        {
          "label": "教育部 UCAN｜資料倉儲與資料庫架構職務",
          "href": "https://ucan.moe.edu.tw/search/search_1_4.aspx?f1=ITC&f2=75",
          "note": "職務簡介分列資料倉儲專員及資料庫架構師。題面門市金額、對帳規則和分工為紙上設定。"
        },
        {
          "href": "https://www.postgresql.org/docs/18/ddl-constraints.html",
          "label": "PostgreSQL 18：主鍵及外鍵",
          "note": "第 5.5.4 至 5.5.5 節區分資料列唯一識別及跨表參照。題面金額和編號均為紙上練習。"
        }
      ],
      "factSummary": "模擬門市帳，6 月 12 日，單位為新臺幣。銷售 S10 為 120 元、S11 為 80 元。退款 T1 為 30 元，已核實原單 S10。T2 為 20 元，原單待查。\n\n日報只扣已確認原單的退款，其餘另列。上游窗口提供原訂單號碼，架構端約定連結欄位，倉儲端回算，由報表負責人核准發布。\n\n當日只有表列的銷售與退款，沒有折讓、匯差或手續費。兩種紀錄分開編號，待查欄須能找到退款原始紀錄。出表人可依兩張簡短交件核對差異，但這類紙面題不會產生實際修改。\n\n把銷售編號、退款編號及原單關聯欄分列。尚無佐證的退款進例外清單，保留原編號和金額，不當作已核抵扣。來源系統負責人補原單欄，不能用同日或同額代替。交件列已核小計、待查金額和審核人；收到補件後再按原口徑重算。\n\n兩邊分別記來源表的版本、使用期間和負責回覆的窗口，待查項不能寫成資料缺失已解決。",
      "taskA": {
        "title": "算出當日摘要",
        "instruction": "列出銷售總額、已確認淨額與待查金額，說明哪個欄位請誰補。"
      },
      "taskB": {
        "title": "寫一則欄位關聯",
        "instruction": "寫出兩種紀錄的識別欄位、兩者的連結方式、T2 的暫列方式與核准人。"
      },
      "rubricTitle": "交接核對",
      "rubricPassRule": "兩邊都完成共同項目，再完成該角色的查核。倉儲端交對帳及補件，架構端說明欄位和發布權責。",
      "rubricItems": [
        "共同：待查退款仍可依編號追查，並另列。",
        "倉儲端：列出三個彙總金額及原單補件人。",
        "架構端：將不同事件的鍵值及關聯欄位區分。",
        "架構端：寫明報表的核准人。"
      ],
      "sampleAnswerA": "銷售 200 元，扣 T1 後已確認淨額 170 元。T2 的 20 元另列，請上游窗口提供原訂單號碼。",
      "sampleAnswerB": "銷售用訂單號碼，退款用退款號碼，退款的原訂單號碼指向銷售。T2 的 20 元留在待查明細，報表負責人決定發布。",
      "publicLinksHeading": "職務參考：",
      "factSummaryHeading": "門市資料與規則：",
      "sampleAnswerALabel": "日報交件示例：",
      "sampleAnswerBLabel": "模型交件示例：",
      "rubricHeading": "每軌自檢：共用項及本軌項",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "從對帳與建模看職缺",
      "summary": "先存下你想看到的兩類成果。",
      "cards": [
        {
          "id": "compare",
          "badge": "比較",
          "meta": "工作成果",
          "tone": "neutral",
          "title": "找其他資料職務比較",
          "description": "看交付偏向資料處理、報表，還是模型決策。",
          "purposeHint": "以一份可聊的交件為線索。",
          "ctaLabel": "瀏覽職業比較",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作單",
          "meta": "擇業筆記",
          "tone": "neutral",
          "title": "把面試問題存起來",
          "description": "整理對帳、欄位核准與後續聯繫的窗口。",
          "purposeHint": "對照職缺上的交接工作。",
          "ctaLabel": "寫入工作單",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "興趣",
          "meta": "何倫 60 題",
          "tone": "roleA",
          "title": "探索 CI 偏好的活動",
          "description": "對照來源明細與規劃資料結構，各試一項。",
          "purposeHint": "用實作感受決定下一題。",
          "ctaLabel": "做興趣測驗",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "職涯測驗",
          "meta": "工作風格",
          "tone": "roleB",
          "title": "認識日報截點的合作方式",
          "description": "遇到缺資料時，觀察自己如何協調資訊。",
          "purposeHint": "拿評估結果追問支援條件。",
          "ctaLabel": "做職涯規劃與工作方式測驗",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "回到職業檔案",
      "profileLinks": [
        {
          "label": "倉儲端",
          "href": "/zh-TW/career/jobs/data-warehousing-specialists"
        },
        {
          "label": "架構端",
          "href": "/zh-TW/career/jobs/database-architects"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "兩種工作都會建模嗎？",
        "answer": "會。倉儲端把來源帶進模型供報表或分析使用，架構端定義之後要共同採用的資料結構。"
      },
      {
        "id": "question-2",
        "question": "能用臺灣職類表算兩邊薪資差嗎？",
        "answer": "無法從職類表算出兩職薪差。表 3 全體工業及服務業的資訊及通訊專業人員，114 年 7 月平均經常性薪資為新臺幣 75,442 元，113 年平均全年薪資所得 121.3 萬元。表 12 另分行業，欄內仍是同一上位職類，沒有兩個職稱各自的數值。\n\n本薪、保證工時、待命給付及專案獎金分列。資料倉儲可核批次對帳、追蹤來源欄位及異常交接是否列職等；架構可核主鍵外鍵、資料模型審查和跨系統驗收是否列職責。只改報表數字無權回查原表，或只畫資料圖沒有複核意見，都較難做為升等證據。用同地同職等固定發薪月數算年額，值班、異常支援和自付費用另外折算。"
      },
      {
        "id": "question-3",
        "question": "出報表前誰決定排除一筆資料？",
        "answer": "先查報表發布規則與負責人。倉儲端提供例外明細，模型端補充定義及關聯限制。"
      },
      {
        "id": "question-4",
        "question": "小團隊會把倉儲與架構合在同一職缺嗎？",
        "answer": "可能。從最近一次日報異常與共用模型改版，看清誰做、誰核、每週各花多少時間。"
      },
      {
        "id": "question-5",
        "question": "兩份檔案都是 CI，還要比什麼？",
        "answer": "比較你對追查來源和定義共用欄位的興趣，並以實際責任與合作方式做決定。"
      },
      {
        "id": "question-6",
        "question": "面談帶哪一種作品比較合適？",
        "answer": "帶一則去識別化的對帳紀錄或設計決策。說明你的驗證方法，以及何時可以交件。"
      },
      {
        "id": "automation-boundary",
        "question": "可把哪部分對帳或模型檢查交給工具？",
        "answer": "排程可提示載入失敗或彙總差異。測試也能讀取樣本檢查欄位關聯。資料使用權限、欄位定義以及是否發報表，應由負責人確認。"
      },
      {
        "id": "criteria-and-career-3",
        "question": "已掌握查詢，怎麼證明能做倉儲或資料庫架構？",
        "answer": "從一份公開資料做兩種交件。倉儲作品先定義一筆事件與來源，再整理每個欄位、延遲資料、查核方式和指標的分母。架構作品可畫簡化的實體關聯圖，列主外鍵、變更的影響範圍及移交的覆核者。用一頁比較寫能共同使用的欄位與需要解釋差異的分界。任何資料都以有權使用的內容為主，不附企業帳號、內部表格或識別資料。面談時再問職缺的第一份獨立交件是整理數字、寫模型還是回應資料移轉的問題，讓作品切合職務。\n\n先看單位主要支援哪種讀者和時點。倉儲可能配合報表、關帳或來源改版，架構可能要配合應用團隊審閱與版本移轉。實際是否需值勤、補休、加班或留到資訊中心，以聘約和主管分配核對。比較兩個職缺時，拆額外的準備、支援、覆核和設計時間，另外核誰可以排優先順序或批准改版。若一直只排工單或重跑資料，未必會累積模型設計或資料運作評估的經驗。用同職等及相同期程比保證薪資，再決定要換多少時間或主責範圍。"
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "倉儲與架構的任務原文",
        "links": [
          {
            "label": "資料倉儲工作條目",
            "href": "https://www.onetonline.org/link/summary/15-1243.01#Tasks",
            "note": "核對來源和載入工作。本題情境為模擬。"
          },
          {
            "label": "資料庫架構工作條目",
            "href": "https://www.onetonline.org/link/summary/15-1243.00#Tasks",
            "note": "核對資料結構與設計活動。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "臺灣職類表與個別職缺的界線",
        "links": [
          {
            "label": "勞動部職類別薪資表 3",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "依職類分列。沒有這兩個職務的可比薪資組合。"
          }
        ]
      },
      {
        "id": "pay-industry-boundary",
        "title": "勞動部表 12 的行業切片",
        "links": [
          {
            "label": "出版影音及資通訊業職類薪資表 12",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435012.ods",
            "note": "資訊及通訊專業人員合併列，查電腦程式設計諮詢和資訊服務兩個欄。"
          }
        ]
      },
      {
        "id": "worksheet-reference",
        "title": "試做參考原件",
        "links": [
          {
            "href": "https://www.postgresql.org/docs/18/ddl-constraints.html",
            "label": "PostgreSQL 18：主鍵及外鍵",
            "note": "第 5.5.4 至 5.5.5 節區分資料列唯一識別及跨表參照。題面金額和編號均為紙上練習。"
          }
        ]
      },
      {
        "id": "tw-big-data-architecture-icap",
        "title": "臺灣倉儲與資料架構職能原件",
        "links": [
          {
            "label": "勞動部 iCAP｜大資料架構開發人員職能基準",
            "href": "https://icap.wda.gov.tw/File/datum/114034001v1.pdf",
            "note": "第 2 頁 P1.2.1–2 及 P2.1.1 涵蓋架構方案、倉儲設計及資料來源整合；標準歸入 2521。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "dermatologists-vs-family-medicine-physicians",
    "locale": "zh",
    "title": "皮肤科医师 vs 全科医师：面试核对转诊职责",
    "description": "皮肤科医师围绕皮肤、毛发和甲的问题提供专科意见。全科医师在多类问题和多次就诊之间负责连续照护及转诊协调。看岗位时，问清专科回函后仍由谁跟进患者。",
    "regionLabel": "中国大陆",
    "authorName": "FermatMind 职业研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "一份皮肤科转诊单少了附件，皮肤科医师会说明专科评估还缺哪份资料。全科医师要确认补件由谁完成、专科意见回到哪里、下一次联系由谁负责。看岗位时，问清这一来一回有没有排进工时。",
      "roleA": {
        "badgeTitle": "皮肤科医师",
        "riasecLabel": "霍兰德 前三维 IRS",
        "aliases": "皮肤科",
        "keywords": "皮肤、毛发和甲，专科意见"
      },
      "roleB": {
        "badgeTitle": "全科医师",
        "riasecLabel": "霍兰德 前三维 SIC · 档案码 SI",
        "aliases": "全科",
        "keywords": "基层医疗、连续照护、转诊协调"
      },
      "interviewBoundaryTitle": "面试核对转诊职责",
      "interviewBoundaryQuestions": [
        "专科意见发回后，补充说明由谁负责？",
        "专科回函缺材料时，哪位人员继续跟单？",
        "转诊交接表上，谁能确认下一次跟进归属？"
      ],
      "riasecBoundaryNote": "卡片显示本站已发布兴趣向量的前三项。原职业资料另列简码 IRS 与 SI。两种排序信息都只描述活动兴趣，执业、签审与岗位要求另核。"
    },
    "topology": {
      "title": "专科意见与连续照护的交接",
      "summary": "转诊附件只是两岗相接的一步。皮肤专科另有专病门诊和病理协作，全科还承担常见问题的首诊与持续照护。",
      "ariaLabel": "皮肤科 / 全科",
      "leftZoneTitle": "皮肤科",
      "leftSteps": [
        {
          "title": "核接诊单",
          "detail": "先核对转诊单的专科问题及收到的资料。"
        },
        {
          "title": "做专科记录",
          "detail": "围绕专科范围完成评估和记录。"
        },
        {
          "title": "发出意见",
          "detail": "发回意见及附件，并列清尚待传回的文件。"
        }
      ],
      "centerZoneTitle": "转诊双向交件",
      "upperBridge": {
        "title": "转诊进入",
        "line1": "转诊方写明要请专科团队回答的问题。",
        "line2": "专科接收人员确认资料是否齐全并记下缺件。"
      },
      "lowerBridge": {
        "title": "材料回传",
        "line1": "全科团队收回专科意见后确认后续安排。",
        "line2": "用收到的文件更新台账，缺件保持待补。"
      },
      "rightZoneTitle": "全科",
      "rightSteps": [
        {
          "title": "梳理背景",
          "detail": "从既往记录和整体就诊需要理解这次转诊。"
        },
        {
          "title": "追踪回函",
          "detail": "在不同就诊之间跟进诊疗安排及专科回函。"
        },
        {
          "title": "确认随访",
          "detail": "确认已收内容，记录待补材料及负责人员。"
        }
      ]
    },
    "matrix": {
      "title": "用文书看两边怎么分工",
      "summary": "苏州相城区同批招聘把两份岗位列在一张表里。人民医院皮肤科岗位要求硕士研究生及以上，专业为皮肤病与性病学或临床医学的相应方向，面向当届毕业生，接受执业医师资格证或相应考试合格证明。元和街道社区卫生服务中心岗位 34 也要求硕士研究生及以上，专业可为临床医学、内科学或全科医学，要求执业医师资格证。先按两行专业与材料核投递，再问科室工作范围和可获得的监督。它是同区岗位比较，不能推成全国准入和两岗薪差。\n\n两岗都可能见到有皮肤问题的患者，交付范围可以从来回的文书看出。\n\n辨别岗位时，可从一次转诊看谁负责什么记录。全科侧可能先汇总经过、既往资料和待追结果，帮助患者明确下一次回看和联系窗口。皮肤专科侧在实际获授权的服务范围内记录专科评估及回函，将其他需要连续管理的事项交适合的团队。医学处理由有资质的临床人员按实际就诊决定，求职对照用职责和信息交接就能说明差异。\n\n如果职位涉及多科协作，问是否会接到专科声明里还没解决的问题，谁接转诊回函、哪位确认下一个回诊时点、院内允许向哪些人提供哪些信息。看可分享的流程示例能发现“参与随访”究竟是安排、转交还是负责连续性。医师执业和医院科别排班也要分开核，两处机构即使拥有相同资历要求，也可能在授权与协调上不同。\n\n评估准备时间时，区分门诊排班、病例复核、院内教学、资格维护和非诊次跟进。将正式薪酬和有条件给付按同一聘期换算，再问哪些时间不另计费。培训经验适合用没有真实病例细节的交接、质量改进或教学过程说明，勿用参与某环节暗示已取得权限。\n\n先看随访责任从哪个工作对象开始。转诊指明专科问题时，皮肤科形成专科评估并给转出方反馈；全科把这次就诊放进已有健康档案，衔接其他病情和原来的随访计划。国务院全科医生制度文件把基层服务、健康管理和转诊衔接纳入同一工作方向。招聘文本里的「随访」还可能只是提醒预约。问上一个病例的回执交给了哪个岗位、结果到达后谁核收、诊务时间是否已经单独排进工作计划。这样能区分与你想做的连续照护相符的岗位，和主要负责专科反馈、预约协调或资料归档的岗位。\n\n说明你处理过的责任类型及获得的监督即可。能迁移的包括识别信息不全、说明初步评估的范围、把后续事项交给有权接收的人，以及对回执缺失保持跟踪。需要补上的是目标科别的训练及聘任条件。皮肤科岗位看专科范围和专病门诊协作；全科岗位看能否把不同时间遇到的问题组织成可接续的随访。可以用纸面设定的交接表展示你追问了哪项信息、谁批准下一步、何时更新状态。写已取得的训练证明确切名称，避免在简历中把进修、轮转、资格、执业注册或院内权限合并成一项。\n\n两科工作都可能接触报告、资料和团队沟通，但其中的决策内容不同。编一份不含真实身份的面谈实例，说明自己交过转诊摘要、专科回复还是长期照护复核单，分别列输入、负责人及已经核实的事项。用这些结果回答接受训练后想多负责哪一个阶段。\n\n安排回看的人和作出临床决定的人可能不同。选择岗位时核病历记录、跨团队回函及有权跟进的职责如何交接。\n\n省卫健委在皮肤科住培说明中区分皮肤疾病门诊及专科外科等方向；国家卫健委的全科基地标准还列全科门诊、病房和基层轮转。看职缺时分别问谁跟进专科评估结果、谁接续基层随访，以及这些时间是否算入排班。",
      "roleAColumn": "皮肤科",
      "roleBColumn": "全科",
      "expandButtonLabel": "展开其余 3 行对照",
      "collapseButtonLabel": "收起额外对照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起始材料",
          "roleA": "先核对转诊单的专科问题及收到的资料。",
          "roleB": "从既往记录和整体就诊需要理解这次转诊。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "核心任务",
          "roleA": "专病门诊有聚焦皮肤问题的诊疗，视任职范围与病理或影像团队协作。可以问机构怎样分派专科复诊与病理报告跟进。",
          "roleB": "全科承担常见问题的首诊、预防保健和持续照护。复诊、社区服务和转诊后续的责任要按实际受聘范围确认。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "职责边界",
          "roleA": "在注册的执业范围及机构授权范围内工作。",
          "roleB": "确认本组内哪位人员承担后续随访。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "完成证据",
          "roleA": "发回意见及附件，并列清尚待传回的文件。",
          "roleB": "确认已收内容，记录待补材料及负责人员。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "岗位环境",
          "roleA": "问院内专病门诊、会诊和病理结果跟进是否占不同班段。",
          "roleB": "问常规预约、临时就诊与跨次随访如何安排，以及谁补位。",
          "defaultVisible": false
        },
        {
          "id": "wave2-work-skills",
          "dimension": "工作技能",
          "roleA": "把专科意见概括成对方能快速核查的记录。",
          "roleB": "追踪一次就诊之后仍待办的事项。",
          "defaultVisible": false
        },
        {
          "id": "wave2-employment",
          "dimension": "聘用与工作条件",
          "roleA": "皮肤专科岗位可能分专病诊次、相关操作与检查反馈，面谈要核哪些占同一班段。",
          "roleB": "家庭医疗工作涵盖连续随访和临时就诊，排班考察服务范围及代理安排。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "意见已到但附件仍未签收",
      "summary": "演示两组如何跟一份缺件的门诊转诊回函。",
      "triggerLabel": "附件待查：",
      "triggerBody": "接收方能看到专科意见，清单中的附件还没有收件证据。",
      "triggerCaveat": "仅判读台账，不做临床判断。",
      "rows": [
        {
          "stage": "发件侧",
          "roleLabel": "皮肤科",
          "tone": "roleA",
          "verifiedFacts": "发送记录列了两份材料。",
          "openGaps": "其中一份材料是否到达仍待核。",
          "actionAndApproval": "向转诊协调员提供发件信息及原有清单。"
        },
        {
          "stage": "接收侧",
          "roleLabel": "全科",
          "tone": "roleB",
          "verifiedFacts": "意见已在接收端可见。",
          "openGaps": "附件可能还在传输，状态未定。",
          "actionAndApproval": "把缺件列入待补记录，并安排下次检查。"
        }
      ],
      "recoveryAcceptanceTitle": "让转诊资料可闭环",
      "recoveryAcceptanceCriteria": "材料与对应转诊单能核对，跟进人和检查时间已写明。",
      "defenseLayerNote": "回函收到与患者后续医疗决定分别记录。"
    },
    "payAndCerts": {
      "title": "工资统计与医师资格",
      "summary": "先区分行业工资和单位实际给出的岗位薪酬。",
      "salaryHeading": "2025 卫生和社会工作行业",
      "salaryBody": "中国大陆国家统计局 2025 年卫生和社会工作行业年平均工资，城镇非私营单位为人民币 146,266 元，城镇私营单位为人民币 75,631 元。两岗共用该行业背景，各自的薪资仍需按机构、岗位和聘用条件核对。\n\n非私营和私营的两项数字反映单位性质，不能拿其中一项代替皮肤科、另一项代替全科。行业工资还覆盖同一行业里的其他专业和非医师岗位。拿到两个聘约时，可先核聘用单位、公示的岗位等级、适用工时和保底发薪月数，再将有条件的诊次绩效、值班补贴与带教安排分别列出。规培或试用期与正式聘用分别计算，避免把一个阶段的收入与另一份聘书的正式待遇直接相减。\n\n皮肤科可问专病门诊、会诊和专科操作是否分工。全科可问连续随访、转诊回执及值班是否占用另计的工作时间。",
      "certs": [
        {
          "name": "医师资格与执业注册",
          "officialScope": "《中华人民共和国医师法》规定通过资格考试取得医师资格，并申请执业注册。",
          "workplaceBoundary": "核对注册的执业地点、类别和范围，专科训练和机构权限另问用人单位。",
          "verificationTips": "请用人单位说明招聘中的全科、皮肤科训练要求分别如何认定。",
          "officialLinks": [
            {
              "label": "《医师法》资格和执业注册章节",
              "href": "https://www.beijing.gov.cn/zhengce/zhengcefagui/202204/t20220412_2674457.html",
              "note": "政府转载全文，可核资格考试和执业注册规定。"
            }
          ]
        },
        {
          "name": "皮肤科与全科住院医师规范化培训",
          "officialScope": "中国医师协会公布的 2022 年住培内容与标准分别设有皮肤科和全科专业方向。进入哪一方向，应核对当地招录公告和培训基地的招生专业。",
          "workplaceBoundary": "培训证明回答受训方向和经历。入职须另核医师执业注册所载的地点、类别和范围，院内具体工作由聘用机构确认。",
          "verificationTips": "向院方索取岗位条件，分别核对认可的住培专业、执业范围及专科门诊或转诊岗位的分工。",
          "officialLinks": [
            {
              "label": "中国医师协会住培内容与标准 2022 年版",
              "href": "https://clinical.jdfy.cn/uploads/file/20240507/9f1512ac37ffb322cba5a44b766464fa.pdf",
              "note": "中国医师协会原件由医院转载。见印刷页 55 皮肤科及 84 全科。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "聘用条件怎么落实",
      "interviewChecklistQuestions": [
        {
          "label": "核接诊单",
          "question": "哪些专科职责任务纳入这一岗位的绩效？"
        },
        {
          "label": "梳理背景",
          "question": "连续照护和转诊跟进是否计入排班？"
        }
      ]
    },
    "checklist": {
      "title": "从专科工作和持续跟诊中选重点",
      "summary": "用岗位常见的交接材料问清自己长期要做的事。",
      "skillsHeading": "我想练哪些事",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "核接诊单",
          "summary": "把专科意见概括成对方能快速核查的记录。",
          "interviewQuestions": [
            "专科意见发回后，补充说明由谁负责？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "梳理背景",
          "summary": "追踪一次就诊之后仍待办的事项。",
          "interviewQuestions": [
            "专科回函缺材料时，哪位人员继续跟单？"
          ]
        }
      ],
      "conditionsHeading": "我想核哪些条件",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "做专科记录",
          "summary": "问院内专病门诊、会诊和病理结果跟进是否占不同班段。",
          "interviewQuestions": [
            "谁协助跟踪当天发出的专科文书？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "追踪回函",
          "summary": "问常规预约、临时就诊与跨次随访如何安排，以及谁补位。",
          "interviewQuestions": [
            "平常负责随访的医生不在时由谁接替？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "转诊交接表上，谁能确认下一次跟进归属？"
      ],
      "crossTrackNote": "若同一职位包含两种工作，问回函、门诊和随访各用多少工作时间。",
      "offlinePrintHint": "带一张匿名转诊文书清单讨论工作职责。"
    },
    "desktopExercise": {
      "sectionTitle": "纸上试做 · 一份回函差在哪里",
      "summary": "只使用模拟转诊记录，不需要医疗知识。",
      "publicLinks": [
        {
          "label": "皮肤科任务原文",
          "href": "https://www.onetonline.org/link/summary/29-1213.00#Tasks",
          "note": "美国职业任务参考。下列台账是教学模拟。"
        }
      ],
      "factSummary": "模拟门诊转诊单 R7。专科文书员 9:20 记录发出专科意见和附件。全科文书员 10:00 只看到意见。共应收两份，不提供任何临床内容。\n\n接收端可见才计入已收，缺件保持待补。专科文书员给发送记录，转诊协调员联系确认到件，全科文书员 12:00 再核收件。 本案中，专科医师对会诊意见负责，全科医师复核随访计划。专科书面回复须由医师确认意见和所列附件均可核，家医追踪记录须确认材料可见并签收责任。附件缺失时两项均待确认。\n\n收件只按 10:00 的画面认列。两张便笺都用 R7，方便对照。只核纸面交接。\n\n分栏记录文件、时间、证据出处与状态。发件证据在 R7「发出材料」栏。协调员核对两处记录，原始记录保持原版。",
      "taskA": {
        "title": "写发件状态",
        "instruction": "写一行发件状态，列两份材料、发送时间、哪个待核、可给协调员什么证据。 写明专科意见与后续计划分别由哪一侧医师负责。 说明专科回复何时能标齐备。"
      },
      "taskB": {
        "title": "写收件跟进",
        "instruction": "算已收比例，写明缺件处理人，以及谁在几点复核。 写明专科意见与后续计划分别由哪一侧医师负责。 说明家医追踪何时能标已接手。"
      },
      "rubricTitle": "核对两份文书便笺",
      "rubricPassRule": "完成通用核对及本轨要求。发件侧定位发送证据，接收侧写清缺件跟进和查收安排。",
      "rubricItems": [
        "两轨共用：按转诊单识别材料，区分登记发出与证实已收。 两侧医师的职责分开，附件待查时不标齐备。",
        "发件侧：列两份材料、发送时间和可交的证据。 专科回复待附件可核后再确认齐备。",
        "接收侧：复算已收比例并保留待补项。",
        "接收侧：写明缺件跟催人、复核时间及查收者。 家医确认附件可见及责任后再接手。"
      ],
      "sampleAnswerA": "R7 会诊意见、附件均于 9:20 登记发出。10:00 只核见意见，附件待确认。将 R7「发出材料」栏交协调员。专科医师待附件可核再确认书面回复齐备；后续跟进由全科医师复核。",
      "sampleAnswerB": "R7 在 10:00 已收专科意见，附件待补。应收两份，已收 1/2，即 50%。协调员联系确认附件，全科文书员 12:00 复核。 专科医师负责会诊意见，全科医师复核随访计划。附件缺失，交接保持待补。 家医待附件可见并确认负责追踪再记已接手。",
      "publicLinksHeading": "专科任务资料：",
      "factSummaryHeading": "文书台账与处理规则：",
      "sampleAnswerALabel": "发件侧参考稿：",
      "sampleAnswerBLabel": "收件侧参考稿：",
      "rubricHeading": "每轨自检：共用项和本轨项",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "比较专科深度与持续跟诊",
      "summary": "先从一份你想交付的工作材料开始。",
      "cards": [
        {
          "id": "compare",
          "badge": "对比",
          "meta": "岗位产出",
          "tone": "neutral",
          "title": "找相邻的医疗工作",
          "description": "对照专科意见和长期记录的交付范围。",
          "purposeHint": "找一条想进一步了解的工作线。",
          "ctaLabel": "浏览相邻职业",
          "href": "/zh/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作单",
          "meta": "择业笔记",
          "tone": "neutral",
          "title": "记下回函问题",
          "description": "记录发回意见后谁查附件，谁接后续。",
          "purposeHint": "考察科室时问有没有固定流程。",
          "ctaLabel": "填写比较工作单",
          "href": "/zh/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "兴趣",
          "meta": "霍兰德 60 题",
          "tone": "roleA",
          "title": "把 IRS 与 SI 放回工作活动",
          "description": "观察自己偏好集中处理一类问题还是跨次协调。",
          "purposeHint": "执业要求继续单独核对。",
          "ctaLabel": "打开兴趣测评",
          "href": "/zh/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "职业测试",
          "meta": "工作风格",
          "tone": "roleB",
          "title": "探索跟进情境下的工作习惯",
          "description": "想想材料信息不全时如何维持沟通。",
          "purposeHint": "用于补充面试问题。",
          "ctaLabel": "做职业规划与工作方式测试",
          "href": "/zh/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "看医师岗位原档案",
      "profileLinks": [
        {
          "label": "皮肤科",
          "href": "/zh/career/jobs/dermatologists"
        },
        {
          "label": "全科",
          "href": "/zh/career/jobs/family-medicine-physicians"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "皮肤科医师和全科医师的首要区别是什么？",
        "answer": "皮肤科聚焦皮肤、毛发和甲的专科诊疗。全科要在不同健康问题与多次就诊之间保持照护的连续。"
      },
      {
        "id": "question-2",
        "question": "全科也会遇到皮肤问题吗？",
        "answer": "会。是否需要专科协作、谁承担后续照护，取决于患者需求、岗位权限和机构流程。"
      },
      {
        "id": "question-3",
        "question": "国家统计局行业工资能给出两岗差额吗？",
        "answer": "先按同城同聘任级别列固定底薪、实际出诊工时、条件绩效、值班和保障。皮肤科岗位核专病门诊、转诊回函与专科职务职责如何计级；全科核连续照护、社区或家庭签约服务及随访责任有没有列入聘任和档级。只有导诊、收表或排期而无相应临床任职和督导的机会，不能当成同级医师岗位。按书面月数和保证工时算年额和时薪，另列门诊绩效、夜班和继续教育费用。行业表不能拆科室待遇。"
      },
      {
        "id": "question-4",
        "question": "应聘时医师资格和注册要核什么？",
        "answer": "核对医师资格及注册的执业范围。再问招聘单位怎么认定岗位所需训练和本机构权限。"
      },
      {
        "id": "question-5",
        "question": "哪个岗位更强调跟进转诊回函？",
        "answer": "接到回函后，先看谁负责后续照护。专科侧记录并回传意见；承担随访的一方负责确认后续时点和接手人。"
      },
      {
        "id": "question-6",
        "question": "兴趣原码能代替临床能力评估吗？",
        "answer": "不能。用它们了解哪类活动更吸引你，另行核实训练、执业要求和实际任务。"
      },
      {
        "id": "automation-boundary",
        "question": "转诊和结果跟进哪些环节能用系统提示？",
        "answer": "系统可按编号标记缺件或提醒复核。文书员确认收件状态，医师负责临床判断和照护安排。提示本身不会替代会诊意见。"
      },
      {
        "id": "compensation-time",
        "question": "同样写每周五天，怎样识别两个职位的有效工时差异？",
        "answer": "把聘用说明中的门诊、报告审核、跨院会诊、回复转诊和安排复诊分开列。有些任务并不出现在诊次表上，仍然会影响到岗时间。全科可追问慢病随访和转诊回执是否有专门时段；皮肤科可追问专病门诊与病理协作是否由同一团队、结果由谁回访。再核必到培训、夜间联络和替班在实际雇用制度中怎样记录，避免拿一方的坐诊表和另一方的全日班表比较。结合书面待遇看额外时间是否已付，才容易识别哪种安排能长期接受。 比较时还应写清计划工作量和实际有薪时段。轮转期、试用期或跨院区支援要另算。"
      }
    ],
    "sourceGroups": [
      {
        "id": "local-side-by-side-role-documents",
        "title": "苏州同区两类医师招聘",
        "links": [
          {
            "label": "苏州相城区卫健系统｜招聘岗位表",
            "href": "https://hrss.suzhou.gov.cn/jsszhrss/gsgg/202602/7ddf55249a27430b83decf3b4bb510ce/files/af2ef0bb0ea34e668cb816e80b06a75e.pdf",
            "note": "岗位 06 为人民医院皮肤科，岗位 34 为元和街道社区卫生服务中心全科。两行均为当次招聘条件。"
          }
        ]
      },
      {
        "id": "work-source",
        "title": "转诊场景下的实际工作条目",
        "links": [
          {
            "label": "皮肤科任务原文",
            "href": "https://www.onetonline.org/link/summary/29-1213.00#Tasks",
            "note": "美国职业任务参考，包含专科诊疗工作。"
          },
          {
            "label": "家庭医学任务原文",
            "href": "https://www.onetonline.org/link/summary/29-1215.00#Tasks",
            "note": "美国职业任务参考，定位连续照护和转诊。"
          },
          {
            "label": "齐鲁医院皮肤科服务范围",
            "href": "https://www.qiluhospital.cn/zzjg/lcks/pfk/ksjs.htm",
            "note": "命名机构样本。核对专病门诊和院内协作。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "2025 卫生和社会工作行业",
        "links": [
          {
            "label": "2025 城镇单位工资行业表",
            "href": "https://www.stats.gov.cn/sj/zxfb/202605/t20260515_1963707.html",
            "note": "按各自统计总体查看卫生和社会工作行业行。"
          }
        ]
      },
      {
        "title": "医师注册及基层转诊政策原文",
        "links": [
          {
            "label": "中华人民共和国医师法",
            "href": "https://www.beijing.gov.cn/zhengce/zhengcefagui/202204/t20220412_2674457.html",
            "note": "核资格、执业注册和执业范围。"
          },
          {
            "label": "国务院关于建立全科医生制度的指导意见",
            "href": "https://www.nhc.gov.cn/wjw/gfxwj/201107/706f06246da4402b919d6c6d58bdf376.shtml",
            "note": "看基层全科职责和转诊分工。"
          },
          {
            "label": "国家卫生健康委｜社区卫生服务管理指导意见",
            "href": "https://www.nhc.gov.cn/jws/c100073/201511/3926d6171adf4e87b48c681a6ebdda8f.shtml",
            "note": "核社区服务和与上级医院协作的制度表述。"
          }
        ],
        "id": "referral-governance"
      },
      {
        "id": "career-market-workflow",
        "title": "皮肤专科与全科岗位原件",
        "links": [
          {
            "label": "江苏省卫健委皮肤科培训内容说明",
            "href": "https://wjw.jiangsu.gov.cn/art/2024/8/16/art_59524_11326729.html",
            "note": "对政协提案的答复说明 2022 版培训细则涉及皮肤病、皮肤外科等方向，不能替代具体岗位的手术权限。"
          },
          {
            "label": "国家卫健委全科医学科设置指导标准",
            "href": "https://www.nhc.gov.cn/qjjys/c100016/201809/72972f53679a4ee580e45cda18e2092a.shtml",
            "note": "核全科门诊、病房和基层实践基地协作。"
          }
        ]
      }
    ]
  },
  {
    "pairId": "dermatologists-vs-family-medicine-physicians",
    "locale": "en",
    "title": "Dermatologists vs. Family Medicine Physicians: Who owns the next record?",
    "description": "Compare the specialty assessment and the continuing-care handoff when family medicine receives the dermatologist’s note but cannot confirm receipt of its attachment.",
    "regionLabel": "United States",
    "authorName": "FermatMind",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "The family medicine office receives a dermatologist’s note, but the expected attachment is missing. Dermatology can check what was sent and confirm the specialty assessment; family medicine keeps the follow-up open until it has what the referral called for. Ask which office records the missing attachment and whose acknowledgment closes the handoff.",
      "roleA": {
        "badgeTitle": "Dermatologists",
        "riasecLabel": "Holland top 3 IRS",
        "aliases": "Dermatology",
        "keywords": "Skin, hair and nail specialty, consult notes"
      },
      "roleB": {
        "badgeTitle": "Family Medicine Physicians",
        "riasecLabel": "Holland top 3 SIC · profile code SI",
        "aliases": "Family medicine",
        "keywords": "Primary care, continuity, referral tracking"
      },
      "interviewBoundaryTitle": "Who owns the next record?",
      "interviewBoundaryQuestions": [
        "Who responds to questions about a returned specialty note?",
        "Who owns follow-up when the referral packet is incomplete?",
        "How do the teams document a change in follow-up ownership?"
      ],
      "riasecBoundaryNote": "The badges rank the first three dimensions of each published FermatMind interest vector. The occupation references separately report IRS and SI. Both describe work interests. Check qualifications, decision authority and work conditions separately."
    },
    "topology": {
      "title": "Two parts of a referral pathway",
      "summary": "The referral shows the point where the two tracks meet. Specialty work may include separate clinics and pathology coordination; family medicine includes preventive and ongoing visits across concerns.",
      "ariaLabel": "Dermatology / Family medicine",
      "leftZoneTitle": "Dermatology",
      "leftSteps": [
        {
          "title": "Review referral",
          "detail": "Review the referral question and the existing records."
        },
        {
          "title": "Document scope",
          "detail": "Provide the focused specialty assessment documented in the consult."
        },
        {
          "title": "Return summary",
          "detail": "Send the agreed consult summary and indicate which documents will follow."
        }
      ],
      "centerZoneTitle": "Exchange of records",
      "upperBridge": {
        "title": "Question into the consult",
        "line1": "The referring team sends a question and relevant records.",
        "line2": "The specialty team confirms what arrived before treating the packet as complete."
      },
      "lowerBridge": {
        "title": "Return to ongoing care",
        "line1": "The receiving team acknowledges the note and checks outstanding documents.",
        "line2": "A receipt records what arrived without transferring clinical decisions."
      },
      "rightZoneTitle": "Family medicine",
      "rightSteps": [
        {
          "title": "Read context",
          "detail": "Review the issue against the existing care and follow-up record."
        },
        {
          "title": "Track referral",
          "detail": "Coordinate care across visits and track the return from the specialist."
        },
        {
          "title": "Confirm follow-up",
          "detail": "Record the responsible team and track whether the agreed documents arrive."
        }
      ]
    },
    "matrix": {
      "title": "Compare specialty depth and continuity",
      "summary": "The work overlaps at the consult. Compare what each role is responsible for before and after it.\n\nLook at the records that arrive before and after a referral. A family physician may work across multiple presenting concerns, arrange follow-up and check whether a specialist’s response has been received. In specialty practice the work focuses on the issue referred to the dermatologist and on communicating the findings and next responsibility. This organizational comparison does not establish what intervention is appropriate or let an applicant claim a clinical privilege. A hospital or practice may credential and assign duties through an additional process.\n\nUse the interview to test what follow-up means in that practice. Ask who monitors referrals, who can access the returned record and which unresolved issues come back to the referring team. If an offer includes both appointments and unpaid coordination, use the written allocations for work outside visits and the employer’s actual terms. An anonymized or fully invented handoff can show your approach without reproducing a patient record. Training, certification and local approval answer separate questions; examine the evidence requested at each step before listing scope on a résumé.\n\nWhen comparing an academic center with community practice, verify what part of the week covers patient visits, teaching or a supervised appointment. The relevant career question is whether you have a route to the work you want to own and a qualified person who can review it. Review any commitment to call, administrative work or coordination at the same time as the base salary.\n\nStart with the inbox. The dermatologist may owe a specialist report for a defined concern, while the family physician may have to reconcile that report with an existing plan and keep track of the next contact. A role may also be responsible for its own follow-up patients. One concrete distinction comes from the 2025 CMS measure on specialist reports: it counts documented receipt against its specified referral population. Receipt answers a narrower question than whether a person has been reached or whether later care is settled. In an interview, ask to see the stages of an anonymized referral workflow. Determine who accepts the referral, who reviews the result, how an unresolved item gets assigned and what counts as closure for that particular job. Look for the stage you would control on an ordinary day rather than the full set of tasks the practice performs.\n\nClear notes, careful referrals and experience identifying what you need from another clinician can help in either setting. A candidate still has to show the training and credentialing that the new job actually requires. For a licensed role, separate the state board’s requirements from specialty certification and from the facility’s grant of privileges. In a portfolio or interview you can describe a mock example: what information was missing when the referral arrived, which reviewer needed it and how the result was communicated across the team. Say which part you handled independently and which part was supervised. Work through classification, time and record ownership using invented details instead of displaying a real patient’s chart. The same method works in the other direction: translate a focused consult into evidence that you can communicate an ongoing responsibility clearly.\n\nUse a residency schedule to compare actual duties. Dermatology training can include dermatopathology and specialty clinics, while family medicine residency devotes increasing time to its continuity clinic. Before comparing two jobs, ask whether reading specialty results, closing referrals and ongoing patient follow-up have protected time.",
      "roleAColumn": "Dermatology",
      "roleBColumn": "Family medicine",
      "expandButtonLabel": "Show 3 more: Setting question, Skills in use, Employment conditions",
      "collapseButtonLabel": "Hide extra rows",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "What starts the work",
          "roleA": "Review the referral question and the existing records.",
          "roleB": "Review the issue against the existing care and follow-up record.",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "Care scope",
          "roleA": "Give focused care for skin, hair and nail concerns. Depending on the setting and privileges, the work can include procedures and coordination with pathology for results.",
          "roleB": "Combine acute visits, preventive services and ongoing care. Keep track of open referrals and follow-up across visits, including results that arrive between appointments.",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "Responsibility",
          "roleA": "The treating clinicians make medical decisions within their scope.",
          "roleB": "The primary care team confirms its follow-up assignment.",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "Handoff evidence",
          "roleA": "Send the agreed consult summary and indicate which documents will follow.",
          "roleB": "Record the responsible team and track whether the agreed documents arrive.",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "Setting question",
          "roleA": "Ask how specialty consultations, procedures, and responsibility for tracking pathology results are scheduled.",
          "roleB": "Ask how scheduled clinic time is balanced with time-sensitive follow-up and cover when the assigned clinician is away.",
          "defaultVisible": false
        },
        {
          "id": "wave2-work-skills",
          "dimension": "Skills in use",
          "roleA": "Summarize a focused consult so another team can find the relevant information.",
          "roleB": "Keep a clear account of tasks and records that continue after a visit.",
          "defaultVisible": false
        },
        {
          "id": "wave2-employment",
          "dimension": "Employment conditions",
          "roleA": "Compare a focused dermatology clinic with a mixed setting that also expects procedural blocks and cross-team follow-up.",
          "roleB": "Compare protected continuity visits and urgent coverage; ask how the practice handles handoffs and panel follow-up.",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "Consult summary received, attachment unconfirmed",
      "summary": "Trace one referral without inferring any clinical result.",
      "triggerLabel": "Open packet: ",
      "triggerBody": "The primary care inbox has the consult note but no confirmation for its attachment.",
      "triggerCaveat": "The exercise only concerns record handling and communication.",
      "rows": [
        {
          "stage": "Consult desk",
          "roleLabel": "Dermatology",
          "tone": "roleA",
          "verifiedFacts": "The sending log lists two documents.",
          "openGaps": "The destination has acknowledged only one.",
          "actionAndApproval": "Keep the attachment open and send the factual status to the referral coordinator."
        },
        {
          "stage": "Continuity desk",
          "roleLabel": "Family medicine",
          "tone": "roleB",
          "verifiedFacts": "The note is visible to the receiving clinic.",
          "openGaps": "The attachment could still be pending.",
          "actionAndApproval": "Route it for document follow-up and keep the assigned check time."
        }
      ],
      "recoveryAcceptanceTitle": "When the record is complete",
      "recoveryAcceptanceCriteria": "Match documents by referral ID, confirm receipt and document who owns the next check.",
      "defenseLayerNote": "A document marked sent still requires receipt evidence before the packet can be closed."
    },
    "payAndCerts": {
      "title": "Pay and entry for two U.S. specialties",
      "summary": "Separate national wage statistics, state authorization and employer privileges.",
      "salaryHeading": "Two May 2025 occupation medians",
      "salaryBody": "U.S. May 2025 OEWS annual median wages are $328,730 for Dermatologists (SOC 29-1213) and $244,180 for Family Medicine Physicians (SOC 29-1215), a difference of $84,550 in the national employee medians. In order from the 10th to the 90th percentile (10th, 25th, 50th, 75th, 90th), the May 2025 national annual rows are Dermatology: $102,810, $139,990, $328,730, $452,450, $578,560; and Family medicine: $76,830, $162,420, $244,180, $334,270, $428,550.\n\nOEWS does not cover self-employment. This difference is a comparison of published estimates across occupations and does not predict an individual offer.\n\nFor a specific practice, put base or guaranteed pay on the same period. Ask how clinic sessions, out-of-hours coverage, performance components and time spent reviewing results are allocated. For a specialty opening, also check procedure privileges and whether they are part of the compensation arrangement.",
      "certs": [
        {
          "name": "State physician licensure",
          "officialScope": "The BLS describes state licensure for physicians, alongside medical training and residency.",
          "workplaceBoundary": "State physician licensure, specialty certification and employer privileges are separate. California and New York publish official state licensing requirements. The target employer establishes its own specialty and credentialing expectations.",
          "verificationTips": "Confirm the requirements for the proposed work with the relevant state board and the employer.",
          "officialLinks": [
            {
              "label": "BLS physician preparation and licensing",
              "href": "https://www.bls.gov/ooh/healthcare/physicians-and-surgeons.htm#tab-4",
              "note": "See the licensing and training section."
            },
            {
              "label": "California Medical Board physician licensing",
              "href": "https://www.mbc.ca.gov/Licensing/Physicians-and-Surgeons/",
              "note": "California physician and surgeon licensing example; verify the board for your degree and practice state."
            }
          ]
        },
        {
          "name": "Physician licensure and specialty credentials",
          "officialScope": "California and New York publish distinct physician licensing criteria. The state license governs practice; specialty training and certification evidence address a different qualification.",
          "workplaceBoundary": "Check the state license, specialty certification and employer privileges on separate lines. Massachusetts requires primary-source verification of core credentials through FCVS for its full-license application. Pennsylvania publishes an MD route with medical education, an accepted exam and approved postgraduate training. Neither state’s general medical license is a specialty certificate.",
          "verificationTips": "Confirm which state license the job requires, which specialty evidence it asks for, and whether the clinic or hospital needs separate privileges.",
          "officialLinks": [
            {
              "label": "California physician and surgeon license",
              "href": "https://www.mbc.ca.gov/Licensing/Physicians-and-Surgeons/Apply/Physicians-and-Surgeons-License/default.aspx",
              "note": "Medical Board of California eligibility for its physician and surgeon license; check the separate osteopathic board route if applicable."
            },
            {
              "label": "New York physician license requirements",
              "href": "https://www.nysenate.gov/legislation/laws/EDN/6524",
              "note": "State Education Law §6524 lists qualifications for physician licensure, not a specialty practice privilege."
            },
            {
              "label": "Massachusetts initial full physician license",
              "href": "https://www.mass.gov/info-details/general-physician-licensing-questions",
              "note": "Board FAQ distinguishes full, administrative and limited categories, and states the full-license FCVS profile requirement."
            },
            {
              "label": "Pennsylvania Board of Medicine physician licensure guide",
              "href": "https://www.pa.gov/agencies/dos/resources/professional-licensing-resources/licensure-processing-guides-and-timelines/medicine-guide",
              "note": "Review the MD education, exam and graduate training route."
            }
          ]
        }
      ],
      "interviewChecklistTitle": "Ask the hiring clinic",
      "interviewChecklistQuestions": [
        {
          "label": "Review referral",
          "question": "Which privileges does the facility expect me to hold?"
        },
        {
          "label": "Read context",
          "question": "How is referral follow-up time handled in the offered schedule?"
        }
      ]
    },
    "checklist": {
      "title": "Choose between specialist depth and longer follow-up",
      "summary": "Mark the parts of the referral you would want to own on a regular basis.",
      "skillsHeading": "Activities to compare",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "Review referral",
          "summary": "Summarize a focused consult so another team can find the relevant information.",
          "interviewQuestions": [
            "Who responds to questions about a returned specialty note?"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "Read context",
          "summary": "Keep a clear account of tasks and records that continue after a visit.",
          "interviewQuestions": [
            "Who owns follow-up when the referral packet is incomplete?"
          ]
        }
      ],
      "conditionsHeading": "Questions about the work setting",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "Document scope",
          "summary": "Ask how specialty consultations, procedures, and responsibility for tracking pathology results are scheduled.",
          "interviewQuestions": [
            "What administrative staff help track outgoing consult notes?"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "Track referral",
          "summary": "Ask how scheduled clinic time is balanced with time-sensitive follow-up and cover when the assigned clinician is away.",
          "interviewQuestions": [
            "Who covers results and record requests during clinician leave?"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "How do the teams document a change in follow-up ownership?"
      ],
      "crossTrackNote": "For a joint appointment, ask how the two kinds of administrative time are allocated.",
      "offlinePrintHint": "Take a blank, de-identified handoff worksheet to a discussion about the role."
    },
    "desktopExercise": {
      "sectionTitle": "Paper task · close the document gap",
      "summary": "Work with the practice receipt log only.",
      "publicLinks": [
        {
          "label": "Dermatology tasks for the referral context",
          "href": "https://www.onetonline.org/link/summary/29-1213.00#Tasks",
          "note": "O*NET work activities. The document log is practice material."
        }
      ],
      "factSummary": "Practice referral R7. The specialty desk log shows that a consult note and an attachment were sent at 09:20. At 10:00 the receiving desk sees the note only. There are two expected documents. No clinical content is supplied.\n\nAn item counts as received only when visible at the destination. Keep a missing item open. The specialty desk provides dispatch details, the referral coordinator requests confirmation, and the primary care desk performs the next receipt check at 12:00. In this example the dermatologist owns the consult opinion and the family physician reviews the follow-up plan. The specialist can confirm the written response complete only after verifying its listed attachment. Family medicine records follow-up as accepted only after the attachment is visible and the clinician accepts ownership.\n\nMatch both notes to R7. Use the 10:00 view for receipt and the dispatch log for transmission. Report status by item only.\n\nKeep the two items separate. The dispatch log identifies the send time for both.",
      "taskA": {
        "title": "Reconcile the outgoing packet",
        "instruction": "Write a status line listing both documents, the dispatch time and which entry lacks receipt. Say what evidence you can give to the coordinator. Name the clinicians who own the opinion and the follow-up plan. State when the specialty response can be complete."
      },
      "taskB": {
        "title": "Triage open paperwork",
        "instruction": "Compute the fraction received and assign the open follow-up. Name the time and owner of the next check. Name the clinicians who own the opinion and the follow-up plan. State when family medicine can accept follow-up."
      },
      "rubricTitle": "Review the referral notes",
      "rubricPassRule": "Pass the shared check and the items for your desk. The sending note accounts for dispatch and the receiving note owns the next receipt check.",
      "rubricItems": [
        "Both: match the packet to the same referral and keep receipt distinct from dispatch. Identify both clinical owners and keep the handoff open.",
        "Consult desk: list each dispatched document, the dispatch time and available proof. Hold specialty completion while the listed attachment is unverified.",
        "Continuity desk: give the received fraction and retain the pending attachment.",
        "Continuity desk: name the confirmation owner and the next receipt-check owner and time. Family follow-up requires a visible attachment and clinician acceptance."
      ],
      "sampleAnswerA": "R7 dispatch log, 09:20: consult note and attachment sent. At 10:00 only the note is visible. Give the dispatch log to the coordinator. The dermatologist holds the response open until the attachment is verified. The family physician reviews follow-up.",
      "sampleAnswerB": "R7 at 10:00: consult note visible, attachment unconfirmed. One of two documents received (50%). The referral coordinator requests confirmation; the primary care desk checks for receipt again at 12:00. The dermatologist owns the opinion; the family physician reviews the follow-up plan. Leave the handoff open while the attachment is unconfirmed. Family medicine records acceptance only after the attachment is visible and the family physician agrees to own follow-up.",
      "publicLinksHeading": "Specialty context reading: ",
      "factSummaryHeading": "Referral packet and local rules: ",
      "sampleAnswerALabel": "Specialty desk example: ",
      "sampleAnswerBLabel": "Receiving desk example: ",
      "rubricHeading": "Check the chart and the requested review",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "Explore the day-to-day split between two clinics",
      "summary": "Use a handoff example to decide which work to learn about next.",
      "cards": [
        {
          "id": "compare",
          "badge": "Compare",
          "meta": "Work products",
          "tone": "neutral",
          "title": "Compare nearby clinical roles",
          "description": "Look at how narrower consult work fits with ongoing care.",
          "purposeHint": "Use the nature of the patient relationship to narrow the choice.",
          "ctaLabel": "Browse comparisons",
          "href": "/en/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "Worksheet",
          "meta": "Decision notes",
          "tone": "neutral",
          "title": "Keep a consult and follow-up question",
          "description": "Record what the specialty and primary teams each expect back.",
          "purposeHint": "Ask how the two teams confirm receipt.",
          "ctaLabel": "Save a note",
          "href": "/en/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "RIASEC",
          "meta": "Holland 60 items",
          "tone": "roleA",
          "title": "Explore activities across IRS and SI",
          "description": "Reflect on your interest in a narrow clinical area or care across issues.",
          "purposeHint": "Keep required medical training separate from interest.",
          "ctaLabel": "Open interest test",
          "href": "/en/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "Career test",
          "meta": "Work style",
          "tone": "roleB",
          "title": "Reflect on how you share follow-up",
          "description": "Think about the kinds of ownership you prefer after a visit.",
          "purposeHint": "Use the result to prepare questions about coordination.",
          "ctaLabel": "Take the career and work style test",
          "href": "/en/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "Check both physician profiles",
      "profileLinks": [
        {
          "label": "Dermatology",
          "href": "/en/career/jobs/dermatologists"
        },
        {
          "label": "Family medicine",
          "href": "/en/career/jobs/family-medicine-physicians"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "What is the biggest difference between the two physician roles?",
        "answer": "Dermatology provides care focused on skin, hair and nails. Family medicine covers a wider range of issues and follows patients across visits."
      },
      {
        "id": "question-2",
        "question": "Can both physicians see a skin concern?",
        "answer": "Yes. Their scope of work and their role in follow-up depend on the setting, the referral and the person's credentials."
      },
      {
        "id": "question-3",
        "question": "How much higher is the published U.S. median in dermatology?",
        "answer": "The May 2025 national U.S. OEWS employee median for dermatologists is $84,550 higher than the median for family medicine physicians. Use written appointment terms to compare a specialty and a continuity practice at the same location and level. Separate base pay, paid clinical time, call pay and contingent productivity or quality awards. Dermatology offers may differ in subspecialty clinic and referral responsibility. Family medicine offers may differ in panel continuity, coordination and call. Ask how independently reviewed clinical responsibilities are documented for grade progression. A scheduling-only or temporary paperwork assignment does not confer the same appointment. Compare guaranteed annual cash and paid hours; list training, call and incentive conditions separately from any national survey estimate."
      },
      {
        "id": "question-4",
        "question": "Is a state license the same as specialty certification?",
        "answer": "They serve different purposes. Check state licensing and ask the employer whether it requires a specialty credential or privileges for the proposed job."
      },
      {
        "id": "question-5",
        "question": "Which work involves ongoing care across more concerns?",
        "answer": "Family medicine includes care across health concerns, ages and repeated visits. A dermatologist can also follow patients over time within the specialty."
      },
      {
        "id": "question-6",
        "question": "Can the interest codes choose a medical specialty for me?",
        "answer": "No. They provide a way to reflect on occupational activities. Check clinical training and observe both work settings before deciding."
      },
      {
        "id": "automation-boundary",
        "question": "Which parts of a referral can software handle?",
        "answer": "A system can match referral identifiers and flag missing attachments. Clinicians keep responsibility for the medical assessment and ongoing care decisions. The receiving team still has to verify receipt and ownership."
      },
      {
        "id": "appointment-and-time",
        "question": "How can I compare practice schedules with the same number of clinic sessions?",
        "answer": "Two schedules may reserve the same number of sessions but distribute non-visit work differently. Separate the scheduled encounter hours from handling specialist reports, reviewing externally produced records, and communicating with patients or other offices. Ask whether those hours are protected time, how coverage is shared and what happens if the person who referred the patient is away. On the dermatology side, verify how consultations and procedure-related work are divided and which activities require facility privileges. On the family medicine side, check whether care transitions and longitudinal follow-up sit in the physician’s schedule or are handled with a care team. Finally, put guaranteed compensation and the time that compensation covers on the same baseline. Productivity targets or ownership draws should get a separate line with the applicable terms."
      }
    ],
    "sourceGroups": [
      {
        "id": "work-source",
        "title": "Tasks behind a specialty referral",
        "links": [
          {
            "label": "Dermatology tasks for the referral context",
            "href": "https://www.onetonline.org/link/summary/29-1213.00#Tasks",
            "note": "O*NET work activities. The document log is practice material."
          },
          {
            "label": "Primary care and referral tasks",
            "href": "https://www.onetonline.org/link/summary/29-1215.00#Tasks",
            "note": "See family medicine activities across visits and health problems."
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "Two May 2025 occupation medians",
        "links": [
          {
            "label": "Dermatologists, May 2025 OEWS",
            "href": "https://data.bls.gov/oesprofile/?year=2025&major_group=290000&occupation=291213&measure=13",
            "note": "Use the national annual median for SOC 29-1213."
          },
          {
            "label": "Family medicine national OEWS measure",
            "href": "https://data.bls.gov/oesprofile/?areas=INDUSTRY,STATE,MSA&major_group=290000&measure=13&occupation=291215&year=2025",
            "note": "Use the national May 2025 annual median for SOC 29-1215."
          }
        ]
      },
      {
        "id": "state-licensure",
        "title": "Physician licensure in California and New York",
        "links": [
          {
            "label": "California physician and surgeon license",
            "href": "https://www.mbc.ca.gov/Licensing/Physicians-and-Surgeons/Apply/Physicians-and-Surgeons-License/default.aspx",
            "note": "Medical Board of California eligibility for its physician and surgeon license; check the separate osteopathic board route if applicable."
          },
          {
            "label": "New York physician license requirements",
            "href": "https://www.nysenate.gov/legislation/laws/EDN/6524",
            "note": "State Education Law §6524 lists qualifications for physician licensure, not a specialty practice privilege."
          }
        ]
      },
      {
        "title": "Physician training, licensure and referral measures",
        "links": [
          {
            "label": "Massachusetts initial full physician license",
            "href": "https://www.mass.gov/info-details/general-physician-licensing-questions",
            "note": "Board FAQ distinguishes full, administrative and limited categories, and states the full-license FCVS profile requirement."
          },
          {
            "label": "Pennsylvania Board of Medicine physician licensure guide",
            "href": "https://www.pa.gov/agencies/dos/resources/professional-licensing-resources/licensure-processing-guides-and-timelines/medicine-guide",
            "note": "Review the MD education, exam and graduate training route."
          },
          {
            "label": "ABFM initial training requirements",
            "href": "https://www.theabfm.org/become-certified/initial-training-requirements/",
            "note": "Family medicine certification preparation; distinct from a state license."
          },
          {
            "label": "American Board of Dermatology training pathway",
            "href": "https://www.abderm.org/residents-and-fellows/residency-training/dermatology-training-pathway",
            "note": "Training evidence and specialty steps."
          },
          {
            "label": "CMS 2025 measure 374",
            "href": "https://qpp.cms.gov/docs/QPP_quality_measure_specifications/CQM-Measures/2025_Measure_374_MIPSCQM.pdf",
            "note": "One program defines closure by receipt of a specialist report. Check population and reporting scope before treating it as a performance measure."
          }
        ],
        "id": "referral-governance"
      },
      {
        "id": "may25-national-pay-rows",
        "title": "National wage percentiles by published occupation",
        "links": [
          {
            "label": "Dermatology",
            "href": "https://www.onetonline.org/link/localwages/29-1213.00",
            "note": "National annual amounts at five published percentiles. Read each occupational group at its stated coverage."
          },
          {
            "label": "Family medicine",
            "href": "https://www.onetonline.org/link/localwages/29-1215.00",
            "note": "National annual amounts at five published percentiles. Read each occupational group at its stated coverage."
          }
        ]
      },
      {
        "id": "career-market-workflow",
        "title": "U.S. specialty training and work settings",
        "links": [
          {
            "label": "AAFP U.S. residency timeline and specialty examples",
            "href": "https://www.aafp.org/students/medical-school/preparing-for-residency",
            "note": "Compares training lengths and explains the family medicine continuity clinic."
          },
          {
            "label": "UCSF dermatology and family medicine career advising",
            "href": "https://meded.ucsf.edu/current-students/advising-career-development/specialty-residency-information-and-advising",
            "note": "Institutional specialty advising discusses dermatopathology, outpatient work, family medicine and other tracks."
          }
        ]
      }
    ]
  },
  {
    "pairId": "dermatologists-vs-family-medicine-physicians",
    "locale": "zh-TW",
    "title": "皮膚科醫師 vs 家庭醫學科醫師：應徵前問清回函由誰接",
    "description": "皮膚科醫師處理皮膚、毛髮與指甲的專科問題。家庭醫學科醫師在不同就診間持續照護，並追蹤轉診回覆。看職缺時，問清一份專科回函送達後，哪一端仍負責追蹤。",
    "regionLabel": "臺灣",
    "authorName": "FermatMind 職業研究",
    "datePublished": "2026-11-30",
    "dateModified": "2026-11-30",
    "defaultPlugins": {
      "ai": false,
      "thirtyDay": false
    },
    "hero": {
      "directAnswer": "一張皮膚科轉診單少了附件，皮膚科醫師會說明專科評估還缺哪項資料。家庭醫學科醫師則要確認補件、轉診回覆及後續追蹤各由誰處理。看職缺時，問清這些工作是否計入排班。",
      "roleA": {
        "badgeTitle": "皮膚科醫師",
        "riasecLabel": "何倫 前三維 IRS",
        "aliases": "皮膚科",
        "keywords": "皮膚、毛髮與指甲，專科意見"
      },
      "roleB": {
        "badgeTitle": "家庭醫學科醫師",
        "riasecLabel": "何倫 前三維 SIC · 檔案碼 SI",
        "aliases": "家醫科",
        "keywords": "基層照護、跨次追蹤、轉診"
      },
      "interviewBoundaryTitle": "應徵前問清回函由誰接",
      "interviewBoundaryQuestions": [
        "專科回覆送出後，收件端疑問可找誰？",
        "轉診回函漏了附件，院所裡誰要跟進？",
        "轉診交接中，誰可確認後續追蹤改由另一組負責？"
      ],
      "riasecBoundaryNote": "卡片以本站公開興趣向量排序前三項。原職業資料另列簡碼 IRS 與 SI。分數描述活動偏好，職缺要求、執業及簽核權另查。"
    },
    "topology": {
      "title": "分清專科回覆與後續追蹤",
      "summary": "轉診交件只是一個交會點。皮膚專科有專病門診與檢查追蹤，家醫科在基層門診維持連續照護及雙向轉診。",
      "ariaLabel": "皮膚科 / 家醫科",
      "leftZoneTitle": "皮膚科",
      "leftSteps": [
        {
          "title": "核對轉診",
          "detail": "確認轉診想詢問的事項和已附上的資料。"
        },
        {
          "title": "整理專科意見",
          "detail": "聚焦專科範圍，完成診療並整理意見。"
        },
        {
          "title": "交回紀錄",
          "detail": "發出意見及附件，列明尚未送達的項目。"
        }
      ],
      "centerZoneTitle": "兩個交接站",
      "upperBridge": {
        "title": "進入專科",
        "line1": "轉診組送出要請專科回答的問題與相關紀錄。",
        "line2": "專科端列清已收到的資料並記錄缺件。"
      },
      "lowerBridge": {
        "title": "回到原團隊",
        "line1": "家醫團隊確認回函與附件的到件狀態。",
        "line2": "留下本次收件證據及下一步的聯繫窗口。"
      },
      "rightZoneTitle": "家醫科",
      "rightSteps": [
        {
          "title": "補足病歷背景",
          "detail": "把轉診問題放回既有看診和追蹤紀錄。"
        },
        {
          "title": "追蹤轉診進度",
          "detail": "追蹤轉診回覆並規劃後續照護。"
        },
        {
          "title": "確認後續",
          "detail": "確認收到哪些資料，並把待補項目列入後續工作。"
        }
      ]
    },
    "matrix": {
      "title": "以一份轉診看分工",
      "summary": "嘉義基督教醫院的同一份主治醫師職缺表可同時核兩科。家庭醫學科及皮膚科都列專科醫師證書，尚需核各科的院內授權、工作場域與接續照護。這個招聘樣本只說明主治聘用如何把證書帶到任用。它沒有列兩科各自薪資，也不能用其他科的月保障條件代入。\n\n交件內容有重疊，兩邊要延續負責的範圍不同。\n\n從一份匿名的轉介單可看出職務差異。家醫端可能要留個案主訴、過去資料、轉介進度和後續窗口，提供專科可用的原始訊息。皮膚專科端核適用範圍並回覆專科評估，回函須讓原端知道哪些資訊要接續管理。職涯對照能說明誰讀、誰留和誰接手，不自行從書面練習推斷診斷或處理方式。\n\n問職缺裡「負責追蹤」是指流程到哪一段。院方允許誰調閱回函，哪個職務接各科來件，下一次聯繫若未完成誰要補查，這些都比兩邊都寫門診更有辨識度。醫師證書、專科資格、院內授權和排班宜用不同欄位列清楚。比較機構時勿將曾經協助的教學、助理記錄或跨科會議寫成可以獨立執行的臨床權限。\n\n談待遇時問診間、行政和教學要用多少書面工時，另外核受僱保障、條件給付、待命及訓練維持。若有比較兩家院所的總月薪，先查相同受僱期間、各自必要時段和薪水中的保證項目。面試可用完全模擬或已獲授權無個資的品管交接做作品，說明核材料和回覆，而不依賴真實病歷。\n\n先釐清個案由誰轉介、交件要回到哪個窗口。參與健保家庭醫師整合性照護計畫的團隊，會依計畫安排整合照護及合作院所轉介，仍須核所應徵的院所是否參與及實際分工。皮膚專科可承接特定問題，整理專科回覆；家醫團隊可能還要把回覆併回原照護計畫，確認後續約診及資訊由誰交代。兩份聘書即使都寫個案管理，工作也可能是跟閱回函、安排複診或追一段較長的照護。面談請對方以去識別化的流程說明哪些欄位由你確認、多久要回覆和代理人是誰。\n\n把能共用的能力寫得具體：遇到不齊的摘要能說出缺什麼、能把需要對方處理的問題講清楚，也知道哪些工作須在監督下進行。專科訓練和資格仍依《專科醫師分科及甄審辦法》及聘用要求核對。家醫團隊可看你能否記清持續追蹤的對象、下一步及交接對象；皮膚科可看你能否整理一份焦點清楚、可供轉診方理解的回覆。以紙上設定的案例說明交出去什麼、如何記錄未結事項、由誰覆核。把輪訓、甄審、執業登記及院所內部分工各自列開，讓對方看出現有經歷與缺的能力。\n\n準備履歷可把輪訓或專科服務分成工作對象、覆核人及你留下的交件。皮膚專科一側說清針對特定問題回覆，家醫一側說明如何接回既有照護安排。若還沒取得目標職缺所列資格，也可列何時及如何補，但把培訓與可執行的工作分開。和院方核值班或跨院區支援時，可以問正職的實際工時和替班規則，別用不同聘期上限比較。\n\n若面試人說兩位醫師輪流跟同一份表，可請對方說先看哪份回函、用哪個職務聯繫未完成的個案、何時會轉回原照護團隊。若只是跟催收件，與負責下一階段照護有別。這個分界也方便確認班表上的診次、文件工時和受督導的安排。\n\n高雄榮總的家醫訓練列家醫門診、家庭訪視及居家醫療，也安排在皮膚科門診受訓。看職缺時，將專科門診及判讀回覆、家醫端長期追蹤分開問，再確認文件追蹤和跨團隊聯繫是否列入工時。",
      "roleAColumn": "皮膚科",
      "roleBColumn": "家醫科",
      "expandButtonLabel": "展開其餘 3 列對照",
      "collapseButtonLabel": "收合額外對照",
      "rows": [
        {
          "id": "comparison-1",
          "dimension": "起點",
          "roleA": "確認轉診想詢問的事項和已附上的資料。",
          "roleB": "把轉診問題放回既有看診和追蹤紀錄。",
          "defaultVisible": true
        },
        {
          "id": "comparison-2",
          "dimension": "工作重心",
          "roleA": "皮膚專科處理皮膚、毛髮與甲的專科診療，依院所工作安排與病理或其他專業協作。也要問清楚誰追蹤專科檢查結果。",
          "roleB": "家醫團隊在基層診所等場域提供連續照護，兼顧預防服務和跨問題追蹤。可問健保體系下的雙向轉診如何落實。",
          "defaultVisible": true
        },
        {
          "id": "comparison-3",
          "dimension": "權責",
          "roleA": "專科訓練、證書與院方授權分別核對。",
          "roleB": "按院所分工確認誰繼續負責個案追蹤。",
          "defaultVisible": true
        },
        {
          "id": "comparison-4",
          "dimension": "移交成果",
          "roleA": "發出意見及附件，列明尚未送達的項目。",
          "roleB": "確認收到哪些資料，並把待補項目列入後續工作。",
          "defaultVisible": true
        },
        {
          "id": "comparison-5",
          "dimension": "工作條件",
          "roleA": "確認專科門診、會診與檢查結果追蹤怎麼分配時段。",
          "roleB": "問診次、雙向轉診與後續照護各有多少固定時間，誰在休假時代理。",
          "defaultVisible": false
        },
        {
          "id": "wave2-work-skills",
          "dimension": "工作技能",
          "roleA": "把專科回覆整理成接收端能查核的文件。",
          "roleB": "追蹤一次就診之後仍需要回覆或收件的工作。",
          "defaultVisible": false
        },
        {
          "id": "wave2-employment",
          "dimension": "任用與工作條件",
          "roleA": "專科門診可能安排個別處置時段，要另外釐清檢驗結果和回診由誰追蹤。",
          "roleB": "家庭醫療有固定門診與臨時需求，問清轉介回條和休假時的照護交班。",
          "defaultVisible": false
        }
      ]
    },
    "incident": {
      "title": "專科意見收到了，附件仍待確認",
      "summary": "用模擬轉診紀錄練習把未結案的文書列清楚。",
      "triggerLabel": "附件待收：",
      "triggerBody": "接收端看得到專科意見，沒有可確認附件到件的資訊。",
      "triggerCaveat": "僅供紙本交接，不含診療情節。",
      "rows": [
        {
          "stage": "專科發件",
          "roleLabel": "皮膚科",
          "tone": "roleA",
          "verifiedFacts": "發件表有意見及附件兩項。",
          "openGaps": "附件是否抵達仍待查。",
          "actionAndApproval": "把發件證據交給轉診聯絡窗口。"
        },
        {
          "stage": "基層收件",
          "roleLabel": "家醫科",
          "tone": "roleB",
          "verifiedFacts": "收件系統可看到意見。",
          "openGaps": "目前未能核對附件。",
          "actionAndApproval": "把缺件登記，安排下一次查看。"
        }
      ],
      "recoveryAcceptanceTitle": "轉診文書的結案條件",
      "recoveryAcceptanceCriteria": "用同一轉診編號核對每項資料，寫出待辦與下一次收件確認人。",
      "defenseLayerNote": "送件端的時間戳記可以作為追蹤線索，收件端可見才代表已收。"
    },
    "payAndCerts": {
      "title": "臺灣薪資與院所核任",
      "summary": "本地薪資表作為背景，面試時把聘用結構問清楚。",
      "salaryHeading": "職類薪資調查不分這兩科",
      "salaryBody": "勞動部表 3 按受僱職類列示，表 18 進一步限定在醫療保健及社會工作服務業。兩表的經常性薪資採月資料，平均全年薪資所得另有統計期。讀表時先看醫師是否仍在合併職類，以及欄位是否有公布；表內沒有可同時對上兩科、同一期別與同統計量的薪資。\n\n比較聘書時，固定保障、門診節數與計算診次的方式要分欄。另列夜間或假日是否須值班、獎勵的生效條件、公假進修是否有薪，以及在不同院區支援的交通成本。用相同聘期計算保障總額，另計達成診次或值班條件才有的給付。研究或教學條件若未寫入聘用通知，再向院方核對。\n\n比較工作條件時，請院所分列保障額、診次、值班以及變動給付。皮膚科核對專科門診、處置與病理協作的時間。家醫科核對追蹤及雙向轉診是否已納入工時。",
      "certs": [
        {
          "name": "醫師證書與執業執照",
          "officialScope": "《醫師法》第 8 條規定，醫師須向執業所在地的直轄市或縣市主管機關辦理執業登記，領有執業執照後才可執業。",
          "workplaceBoundary": "醫師證書與執業登記分開核對。科別證書及院所交付的門診、會診或轉診工作另查聘任文件。",
          "verificationTips": "收到聘書後，核對實際執業地點、支援安排與院所協助辦理登記的窗口。",
          "officialLinks": [
            {
              "label": "醫師法第 8 條",
              "href": "https://law.moj.gov.tw/LawClass/LawSingle.aspx?pcode=L0020001&flno=8",
              "note": "查執業登記、執照與更新規定。"
            }
          ]
        },
        {
          "name": "皮膚科與家庭醫學科專科甄審",
          "officialScope": "《專科醫師分科及甄審辦法》列出家庭醫學科與皮膚科。醫師完成相關專科訓練，或持有經中央主管機關認可的外國專科證書，才能按相應規定參加甄審。",
          "workplaceBoundary": "面試時確認院所要求的科別和專科醫師證書。取得證書後，門診、會診或跨院區支援仍須核對院所安排。",
          "verificationTips": "依本人訓練經歷核對甄審資格，並詢問職缺是否要求到職前領有對應專科醫師證書。",
          "officialLinks": [
            {
              "label": "衛福部專科分科及甄審規定",
              "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0020028",
              "note": "查家庭醫學科、皮膚科與訓練、甄審條件。"
            }
          ]
        }
      ],
      "interviewChecklistTitle": "問院所的安排",
      "interviewChecklistQuestions": [
        {
          "label": "核對轉診",
          "question": "聘任是否要求專科醫師證書？哪些工作需要另外核定？"
        },
        {
          "label": "補足病歷背景",
          "question": "受聘後計入排班的門診與轉診追蹤各有多少？"
        }
      ]
    },
    "checklist": {
      "title": "對照專科深度與跨次照護",
      "summary": "拿最近一次轉診的分工來問，比職缺名稱更清楚。",
      "skillsHeading": "想試的工作",
      "skillsOptions": [
        {
          "id": "skill-1",
          "track": "roleA",
          "label": "核對轉診",
          "summary": "把專科回覆整理成接收端能查核的文件。",
          "interviewQuestions": [
            "專科回覆送出後，收件端疑問可找誰？"
          ]
        },
        {
          "id": "skill-2",
          "track": "roleB",
          "label": "補足病歷背景",
          "summary": "追蹤一次就診之後仍需要回覆或收件的工作。",
          "interviewQuestions": [
            "轉診回函漏了附件，院所裡誰要跟進？"
          ]
        }
      ],
      "conditionsHeading": "想核對的環境",
      "conditionsOptions": [
        {
          "id": "condition-1",
          "track": "roleA",
          "label": "整理專科意見",
          "summary": "確認專科門診、會診與檢查結果追蹤怎麼分配時段。",
          "interviewQuestions": [
            "專科門診有轉診行政協助嗎？"
          ]
        },
        {
          "id": "condition-2",
          "track": "roleB",
          "label": "追蹤轉診進度",
          "summary": "問診次、雙向轉診與後續照護各有多少固定時間，誰在休假時代理。",
          "interviewQuestions": [
            "醫師不在時，待追蹤案件由誰接手？"
          ]
        }
      ],
      "defaultInterviewQuestions": [
        "轉診交接中，誰可確認後續追蹤改由另一組負責？"
      ],
      "crossTrackNote": "兼任兩邊的職務，請院所說明專科門診和長期追蹤各自的排班。",
      "offlinePrintHint": "面談可拿一份去識別化的文件清單討論交接。"
    },
    "desktopExercise": {
      "sectionTitle": "紙上試做 · 回函的附件到了嗎",
      "summary": "依兩張模擬清單完成發件與收件的交接。",
      "publicLinks": [
        {
          "label": "健保署轉診服務說明",
          "href": "https://www.nhi.gov.tw/ch/cp-1517-7e419-3255-1.html",
          "note": "查臺灣的轉診條件與回覆背景。題面的文件及時點採情境設定。"
        }
      ],
      "factSummary": "模擬轉診 R7。專科行政人員 09:20 登記送出會診意見及附件。家醫科行政人員 10:00 只能看到會診意見。預計收件共兩份，無個案健康內容。\n\n收件端可查到才算收到。缺件仍列待收。專科端提供發件紀錄，轉診聯絡人確認到件，家醫科行政人員 12:00 再查收。 本案中，皮膚科醫師負責會診意見，家醫科醫師複核後續照護計畫。專科醫師須確認意見所列附件可核，才能確認書面回覆齊備。家醫須查到附件及確認追蹤責任後，才能記已接手。\n\n收件只按 10:00 的畫面認列。兩張便箋都用 R7，方便比對。只核紙上交接。\n\n分欄記文件、時間、證據出處及狀態。發件證據在 R7「送出文件」欄；聯絡人對照兩份原件，保留各自版本。",
      "taskA": {
        "title": "整理發件明細",
        "instruction": "列兩件文件並寫登記時間，指出哪件待收，說明要給聯絡人哪一項證明。 寫明會診意見與後續照護計畫各由哪一側醫師負責。 說明專科何時能確認回覆齊備。"
      },
      "taskB": {
        "title": "算收件比例與分工",
        "instruction": "算已收件比例，交代待收件怎麼處理，以及下次誰在哪個時間查看。 寫明會診意見與後續照護計畫各由哪一側醫師負責。 說明家醫何時能確認接手。"
      },
      "rubricTitle": "核對兩份交件",
      "rubricPassRule": "先完成共同查核，再交該角色的成果。專科端釐清發件，家醫端釐清收件及後續。",
      "rubricItems": [
        "共同：依轉診編號核件，區分送出和已收。 分開兩側醫師權責；附件未收，交接未齊。",
        "專科端：列兩項文件、登記時間及發件證據。 所列附件仍待核，專科未確認回覆齊備。",
        "家醫端：用應收件數作分母，保留待收附件。",
        "家醫端：明列聯絡人、下次查收人與時間。 家醫查到附件並確認責任後才可接手。"
      ],
      "sampleAnswerA": "R7 會診意見與附件均在 09:20 登記送出。10:00 只見意見，附件待收。將 R7「送出文件」欄交轉診聯絡人。專科醫師待附件可核再確認書面回覆齊備，家醫科醫師複核後續追蹤。",
      "sampleAnswerB": "R7 於 10:00 已見會診意見，附件待收。應收兩件，已收 1/2，即 50%。轉診聯絡人確認到件，家醫科行政人員 12:00 再查。 皮膚科醫師負責會診意見，家醫科醫師複核後續照護計畫。附件待收，交接仍未齊。 家醫查到附件、確認追蹤責任後再註明已接手。",
      "publicLinksHeading": "皮膚專科任務參考：",
      "factSummaryHeading": "轉診清單與處理規則：",
      "sampleAnswerALabel": "專科端交件示例：",
      "sampleAnswerBLabel": "家醫端交件示例：",
      "rubricHeading": "每軌自檢：共用項及本軌項",
      "showPublicLinkNotes": true
    },
    "tools": {
      "title": "從交接的末端看兩份職缺",
      "summary": "先找出偏好的門診與後續工作。",
      "cards": [
        {
          "id": "compare",
          "badge": "比較",
          "meta": "工作成果",
          "tone": "neutral",
          "title": "看相鄰的醫療工作線",
          "description": "用會診意見與跨次照護比較其他職務。",
          "purposeHint": "看你更想承擔哪段交接。",
          "ctaLabel": "瀏覽職業比較",
          "href": "/zh-TW/career/compare"
        },
        {
          "id": "worksheet",
          "badge": "工作單",
          "meta": "擇業筆記",
          "tone": "neutral",
          "title": "記錄下一次查收的問題",
          "description": "把專科端與家醫端的聯絡窗口一起記下。",
          "purposeHint": "到院所面談時確認。",
          "ctaLabel": "寫入工作單",
          "href": "/zh-TW/career/interest-worksheet#my-worksheet"
        },
        {
          "id": "holland",
          "badge": "興趣",
          "meta": "何倫 60 題",
          "tone": "roleA",
          "title": "把 IRS 與 SI 對應到活動",
          "description": "回想專題式工作和跨問題追蹤的差異。",
          "purposeHint": "興趣與醫師資格分開看。",
          "ctaLabel": "做興趣測驗",
          "href": "/zh-TW/tests/holland-career-interest-test-riasec"
        },
        {
          "id": "career94",
          "badge": "職涯測驗",
          "meta": "工作風格",
          "tone": "roleB",
          "title": "探索追蹤責任下的協作方式",
          "description": "遇到資料不齊時，想想會怎麼維持溝通。",
          "purposeHint": "根據結果追問實際支援。",
          "ctaLabel": "做職涯規劃與工作方式測驗",
          "href": "/zh-TW/tests/career-planning-and-work-style-test"
        }
      ],
      "profileLinksLabel": "查看兩端醫師檔案",
      "profileLinks": [
        {
          "label": "皮膚科",
          "href": "/zh-TW/career/jobs/dermatologists"
        },
        {
          "label": "家醫科",
          "href": "/zh-TW/career/jobs/family-medicine-physicians"
        }
      ]
    },
    "faqs": [
      {
        "id": "question-1",
        "question": "皮膚科和家醫科工作的主要差別是什麼？",
        "answer": "皮膚科聚焦皮膚、毛髮與指甲的專科診療。家醫科提供橫跨不同問題與就診的照護。"
      },
      {
        "id": "question-2",
        "question": "家醫科會碰到皮膚相關問題嗎？",
        "answer": "會。院所如何安排初次接觸、轉診與後續追蹤，可從受聘地點的實際分工確認。"
      },
      {
        "id": "question-3",
        "question": "可用臺灣職類薪資表算兩科差距嗎？",
        "answer": "用同縣市同聘任層級的聘書列本薪、排班、值勤與條件績效。皮膚科看專病門診、轉介回函和任務授權能否反映職等；家醫看持續照護、轉診協調和後續追蹤如何列入聘任與調薪。只協助掛號、排班或填單的職缺不能比作同級醫師聘任。保證月薪乘書面發薪月數，再按有薪工時折算，值勤加給及未承諾的績效另列。"
      },
      {
        "id": "question-4",
        "question": "應徵時要怎麼核對專科資格？",
        "answer": "先分開核對醫師證書、執業登記與專科訓練、甄審。再向院所確認這份職務要求哪項專科資格，以及核任、診次和特定工作權責。"
      },
      {
        "id": "question-5",
        "question": "收到轉診回函後，由誰負責追蹤？",
        "answer": "先看院所分工。會診端提供意見與附件，原照護團隊確認已收與後續如何安排。"
      },
      {
        "id": "question-6",
        "question": "IRS 和 SI 可以用來選專科嗎？",
        "answer": "可以用於思考對工作活動的興趣。實際選擇還應了解訓練路徑、職缺內容和照護責任。"
      },
      {
        "id": "automation-boundary",
        "question": "病歷或轉診系統可以代做多少事？",
        "answer": "系統能提示缺件、配對轉診編號或提醒追蹤。行政端核實收件，醫師負責臨床判斷及照護安排。"
      },
      {
        "id": "scheduled-and-unscheduled",
        "question": "同樣是固定診次，為何仍要核對每週實際工時？",
        "answer": "診次能看出看診安排，但院所其他責任也占工作時間。可以用一週的班表分欄記門診、值班、會診、團隊討論、回函及追蹤，再問其中哪些已保留的工作時段、有沒有報支或代班制度。皮膚科職缺可核處置和專科結果如何接續，家醫科可核雙向轉診和慢性病追蹤如何分工。院方若說另有研究、教學或行政時數，也先看實際聘約如何寫。把有保障的待遇除以包含必做任務的工時，再把不確定的獎勵另計，較能比較不同院所的排程。"
      }
    ],
    "sourceGroups": [
      {
        "id": "local-side-by-side-role-documents",
        "title": "同一醫院的兩科主治聘任",
        "links": [
          {
            "label": "嘉義基督教醫院｜主治醫師職缺表",
            "href": "https://www.cych.org.tw/hr2.aspx",
            "note": "家庭醫學科與皮膚科主治醫師皆列專科醫師證書要求，不能據此推知門診量或薪資。"
          }
        ]
      },
      {
        "id": "work-source",
        "title": "專科與家醫的任務線索",
        "links": [
          {
            "label": "皮膚科核心職務",
            "href": "https://www.onetonline.org/link/summary/29-1213.00#Tasks",
            "note": "美國工作任務參考，題面為模擬資料。"
          },
          {
            "label": "家庭醫學照護工作",
            "href": "https://www.onetonline.org/link/summary/29-1215.00#Tasks",
            "note": "美國職業任務參考，對照持續照護與轉診。"
          }
        ]
      },
      {
        "id": "pay-source",
        "title": "職類薪資調查不分這兩科",
        "links": [
          {
            "label": "依職類分列的薪資表",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435003.ods",
            "note": "職類別薪資調查表 3，作為本地職類背景。"
          },
          {
            "label": "醫療保健及社會工作服務業職類表",
            "href": "https://statdb.mol.gov.tw/html/s3/svy14/1435018.ods",
            "note": "表 18，查看行業邊界與職類。"
          }
        ]
      },
      {
        "id": "tw-role-authority",
        "title": "臺灣資格與權責原文",
        "links": [
          {
            "label": "醫師法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=L0020001",
            "note": "查醫師及牙醫師執業的法律基礎。"
          },
          {
            "label": "專科醫師分科及甄審辦法",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?PCode=L0020028",
            "note": "查本地專科名稱、訓練及甄審程序。"
          }
        ]
      },
      {
        "title": "轉診照護計畫及醫療機構原文",
        "links": [
          {
            "label": "健保署｜全民健康保險家庭醫師整合性醫療照護計畫",
            "href": "https://www.nhi.gov.tw/ch/cp-6319-e04c7-3255-1.html",
            "note": "看適用的計畫資料、轉介和合作院所範圍。"
          },
          {
            "label": "健保署｜家庭醫師轉診說明",
            "href": "https://www.nhi.gov.tw/ch/cp-1517-7e419-3255-1.html",
            "note": "民眾如何使用家庭醫師與轉診安排的例子。"
          },
          {
            "label": "衛生福利部｜醫療機構設置標準",
            "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=L0020025",
            "note": "用於核院所型態和適用標準，不作個人科別認定。"
          }
        ],
        "id": "referral-governance"
      },
      {
        "id": "career-market-workflow",
        "title": "臺灣同院皮膚科與家醫科工作樣本",
        "links": [
          {
            "label": "高雄榮總家庭醫學部訓練",
            "href": "https://org.vghks.gov.tw/fm/cp.aspx?n=1030089ECCA1591F&r=49772224",
            "note": "同一醫院的家醫訓練列皮膚科門診輪訓，也分列家醫門診、家庭訪視與居家醫療。"
          },
          {
            "label": "衛福部皮膚科訓練計畫認定基準",
            "href": "https://www.mohw.gov.tw/dl-87650-e3880c9e-9124-46ef-9db7-99616f89cab9.html",
            "note": "核專科住院醫師計畫與受訓期間的教學監督。"
          }
        ]
      }
    ]
  }
];
