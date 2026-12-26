import { discHistory, historyLink } from "./history";
import type { DiscFlagshipContent } from "../schema";

export const discEn: DiscFlagshipContent = {
  locale: "en",
  brand: "DISC work styles",
  title: "Free DISC Personality Test: 60 Questions on Work Styles",
  description: "Take a free DISC personality quiz in 5–8 minutes. Answer 60 questions about work, see all four scores and learn how to read close results. No sign-up required.",
  hero: {
    breadcrumb: {
      home: {
        href: "/en",
        label: "FermatMind"
      },
      tests: {
        href: "/en/tests",
        label: "All assessments"
      },
      label: "Breadcrumbs"
    },
    eyebrow: null,
    title: "Free DISC Assessment",
    subtitle: "How do you work with others?",
    subtitlePlacement: "inside",
    intro: "When a project stalls, do you push for a decision or ask for more input? This 60-question DISC personality quiz covers the past three months. See your D, I, S and C scores and a basic interpretation free. The full report is an optional one-time purchase.",
    secondaryCta: {
      href: "/en/reports/samples/disc?version=2",
      label: "Explore a sample report"
    },
    trustBadges: [
      "Four free scores",
      "About 5–8 minutes",
      "No sign-up"
    ]
  },
  start: "Start the free 60-question test",
  toc: "On this page",
  sections: "sections",
  swipe: "Swipe to see all columns",
  preview: {
    title: "Sample report · Fictional responses",
    tabs: [
      "One lead",
      "Close pair",
      "All close"
    ]
  },
  chapters: [
    {
      id: "questionnaire-results",
      variant: "resultShowcase",
      "label": "Why take a DISC assessment?",
      "title": "What does a DISC assessment tell you?",
      "lead": "DISC describes how often you make decisions, draw people into a discussion, support teammates and check details. Answer 60 questions to see all four scores and a basic interpretation for free.",
      "blocks": [
        {
          "type": "profilePreview",
          "title": "Behavioral profile",
          "context": "The first person to speak might say “Let’s decide today” or ask “Who sees this differently?” A profile helps you see when you tend to do both.",
          "checklist": [
            {
              "label": "How you move decisions forward",
              "text": "Do you propose a plan or ask for more ideas first? In this example, both D and I stand out."
            },
            {
              "label": "How you support a team",
              "text": "When a teammate falls behind, S points to sharing the workload and C to checking what’s due."
            },
            {
              "label": "What a gap means",
              "text": "Each scale runs from 0 to 100. D and I are five points apart. A lower S score alone tells you little about someone’s reliability."
            },
            {
              "label": "A question to try",
              "text": "After proposing a plan, ask what evidence would change the decision. Notice whether the discussion changes your plan."
            }
          ],
          "caption": "D and I are only five points apart. The report reads them together as a tendency to propose a plan and invite a response."
        }
      ]
    },
    {
      id: "questionnaire-purpose",
      variant: "structure",
      "label": "Origins and measurement",
      "title": "What is a DISC behavioral style test?",
      "lead": "A DISC personality assessment describes how you work with others. Think about the past three months. How often did you push for a decision (D), invite input (I), offer support (S) or check the details (C)? All four scores can be high. This self-report can’t tell you whom to hire.",
      "blocks": [
        {
          "type": "timeline",
          "counts": [
            15,
            15,
            15,
            15
          ],
          "question": "How did a theory of behavior become a questionnaire?",
          "context": [
            "In his 1928 book Emotions of Normal People, psychologist William Moulton Marston described four ways people respond to their surroundings. He never wrote a test to measure them.",
            "In the mid-20th century, Walter Clarke asked people to choose adjectives that described them. He used Marston’s ideas to interpret the results. Later reports compared colleagues’ styles and explored how people lead teams and handle conflict. The timeline follows one commercial product line. "
          ],
          "nodes": discHistory([
            "Four ways of responding",
            "An adjective checklist",
            "A revised item set",
            "Side-by-side profiles",
            "Leadership behaviors",
            "Responding to conflict"
          ]),
          "scrollHint": "Swipe to explore all six milestones →",
          "caption": "From theory to commercial assessments, 1928–2017. Follow each link for the source. FermatMind scores its 60 items independently.",
          "reading": {
            "historyLink": historyLink("Explore DiSC history (PDF) ↗"),
            "interpretation": {
              "title": "Why does a D score of 83.3 lead to two different readings?",
              "text": "Two people often suggest a next step when a discussion stalls. One says, “Let’s try it for a week.” The other adds, “What risks have I missed?” They may propose action equally often but differ in how often they invite others in. Compare their I scores."
            },
            "comparison": {
              "labels": [
                "Example 1 · One leading score",
                "Example 2 · Two close scores"
              ],
              "example": "D 83.3　I 63.3",
              "point": {
                "label": "I and D",
                "value": 83.3
              },
              "peer": 78.3,
              "peerJoiner": " and ",
              "unit": "scores",
              "caption": "Only I changes in these examples. Both have S at 46.7 and C at 60.0. The 0–100 scale describes reported frequency and gives no population rank."
            },
            "takeaway": {
              "title": "Does a lower score mean less skill?",
              "text": "Someone who rarely speaks up at meetings may check everyone’s responsibilities afterwards. To assess how clearly they communicated, ask whether teammates knew what to do next. Frequency alone cannot establish skill or support hiring decisions or clinical diagnoses."
            },
            "glossary": {
              "label": "Compare four responses to one situation →",
              "href": "#disc-directions"
            }
          },
          "measures": {
            "title": "D stands alone",
            "text": "The gap is 20 points. This person reports proposing action more often than drawing others into a discussion."
          },
          "limits": {
            "title": "Read D and I together",
            "text": "A five-point gap falls within the 6.25-point window. Both proposing action and inviting feedback deserve attention."
          },
          "design": {
            "title": "Does every DISC test have 60 questions?",
            "text": "Versions vary in length and format. FermatMind uses five responses from almost never to almost always. Each dimension has 15 items, three each on starting tasks, sharing ideas, sustaining cooperation, adapting to change and checking work before delivery."
          },
          "scoring": {
            "label": "See how an answer is scored →",
            "href": "#questionnaire-method"
          }
        }
      ]
    },
    {
      id: "disc-directions",
      variant: "dimensionSpectrum",
      "label": "Is a higher score better?",
      "title": "How do I read the four scores in my DISC profile?",
      "lead": "Each DISC dimension has its own 0–100 scale. A higher score means you reported doing something more often over the past three months. All four can be high or low. No score is inherently better. Imagine registration opens on Friday and your check-in volunteer just cancelled. What would you do first?",
      "blocks": [
        {
          "type": "discDimensions",
          "items": [
            {
              "axis": "D",
              "name": "Drive",
              "question": "Should registration still open on Friday?",
              "text": "With a higher D, you might keep Friday and set a deadline to find cover. With a lower D, you might hear from each team before setting a date.",
              "prompt": "How long would you wait before making a call if nobody else did?",
              "href": "/en/tests/explore/disc/results/single-d"
            },
            {
              "axis": "I",
              "name": "Influence",
              "question": "How do you get ideas flowing?",
              "text": "With a higher I, you might float a suggestion in the group chat and invite alternatives. With a lower I, you might listen first and reply privately later.",
              "prompt": "What would you say if nobody replied?",
              "href": "/en/tests/explore/disc/results/single-i"
            },
            {
              "axis": "S",
              "name": "Steadiness",
              "question": "Who can cover the shift?",
              "text": "With a higher S, you might ask when a teammate is free and walk them through check-in. With a lower S, you might reassign shifts and leave each person to organize their work.",
              "prompt": "When would you next check in with the replacement?",
              "href": "/en/tests/explore/disc/results/single-s"
            },
            {
              "axis": "C",
              "name": "Careful checking",
              "question": "Is the new roster ready to share?",
              "text": "With a higher C, you might compare each entry with the registration page. With a lower C, you might share confirmed shifts now and check the full list later.",
              "prompt": "If you had time for one last check, what would you verify?",
              "href": "/en/tests/explore/disc/results/single-c"
            }
          ],
          "examples": [
            {
              "question": "Why ask a question after making a decision?",
              "text": "This person often suggests a next step and invites a response. “Let’s keep Friday. Which shifts still need cover?” is one way the two habits can work together.",
              "prompt": "Whose response last changed your plan?"
            },
            {
              "question": "Why rehearse a handover together?",
              "text": "This person often supports teammates and checks details. A trial check-in helps a new volunteer learn the steps and can reveal a missing name.",
              "prompt": "What did you check, and how much time did you leave for questions?"
            }
          ],
          "summary": "Compare 20 pairs of behaviors across five situations",
          "hint": "Follow each dimension from the start of a task to the final check.",
          "description": "These everyday examples illustrate each dimension in context. The situations have no separate scores.",
          "legacy": "The four dimension links lead to legacy 24-item guides. Use the four independent scores and their gaps for the 60-item version.",
          "contexts": [
            {
              "title": "Starting a task",
              "pairs": [
                [
                  "Suggest a trial today.",
                  "Wait for a group decision."
                ],
                [
                  "Invite a newcomer to share ideas.",
                  "Read the brief before joining in."
                ],
                [
                  "Ask a partner how they like to work.",
                  "Start separately and coordinate as needed."
                ],
                [
                  "List deliverables from the brief.",
                  "Draft from experience."
                ]
              ]
            },
            {
              "title": "Sharing opinions",
              "pairs": [
                [
                  "State your preference during a disagreement.",
                  "Hear every case first."
                ],
                [
                  "Share a story and invite reactions.",
                  "Send a written view privately."
                ],
                [
                  "Wait when a speaker pauses.",
                  "Use the pause to move on."
                ],
                [
                  "Ask for an example to clarify a term.",
                  "Proceed with your interpretation."
                ]
              ]
            },
            {
              "title": "Working together",
              "pairs": [
                [
                  "Propose names when roles are unclear.",
                  "Let people volunteer."
                ],
                [
                  "Praise a contribution in the group.",
                  "Thank the person privately."
                ],
                [
                  "Schedule a weekly check-in.",
                  "Connect when an issue arises."
                ],
                [
                  "Record changes to assignments.",
                  "Work from verbal agreements."
                ]
              ]
            },
            {
              "title": "Adapting to change",
              "pairs": [
                [
                  "Pick an alternative on the spot.",
                  "Wait for clearer options."
                ],
                [
                  "Gather the group to brainstorm.",
                  "Test an idea alone before sharing."
                ],
                [
                  "Allow time to adjust.",
                  "Switch routines immediately."
                ],
                [
                  "Check the latest written guidance.",
                  "Act on a colleague’s summary."
                ]
              ]
            },
            {
              "title": "Checking work",
              "pairs": [
                [
                  "Prioritize revisions immediately.",
                  "Wait for others to set priorities."
                ],
                [
                  "Demo the update and ask for feedback.",
                  "Send notes and wait for questions."
                ],
                [
                  "Arrange a follow-up after delivery.",
                  "Leave follow-up to the recipient."
                ],
                [
                  "Retest the step that failed.",
                  "Send the revision immediately."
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
      "label": "Four scores and 15 combinations",
      "title": "What model does the DISC test use?",
      "lead": "DISC describes four dimensions of behavior at work with others. FermatMind asks how often you move a decision forward, draw people into a discussion, support teammates and check details. Your report keeps all four scores and interprets the ones near the top together.",
      "blocks": [
        {
          "type": "funnel",
          "items": [
            {
              "title": "Can a quick decision-maker also check every detail?",
              "text": "A venue cancels. You pick a new location on the spot, then open a map to check the entrance. The first action tells everyone where to go. The second keeps people from arriving at the wrong door. The questionnaire asks about drive (D) and checking (C) separately so both habits can show up."
            },
            {
              "title": "The four scores do not have to add up to 100",
              "text": "If you often make decisions and check details, both scores can be high. Suppose D is 83.3, C is 78.3 and both remaining scores are more than 6.25 points below D. Your report will discuss D and C together."
            },
            {
              "title": "How do 60 answers lead to 15 combinations?",
              "text": "Each dimension has 15 items. After aligning the scoring direction, we convert each total to a 0–100 scale. We keep the highest score and every dimension within 6.25 points of it. At least one dimension qualifies. That gives four possible singles, six pairs, four trios and one group of four."
            }
          ],
          "sources": [
            {
              "title": "The DISC framework",
              "text": "The letters give people a shared vocabulary for discussing behavior. Questionnaires differ in wording, response format and reporting. Evidence for another instrument cannot establish the validity of this one."
            },
            {
              "title": "FermatMind’s 60-item questionnaire",
              "text": "Each dimension has 11 forward-scored and four reverse-scored items. The 6.25-point window determines what the report discusses. It does not establish statistical significance."
            }
          ]
        },
        {
          "type": "note",
          "title": "Does D / I always mean the same frequency?",
          "text": "Imagine two people who both score 35 on S and C. One scores 85 on D and 80 on I. The other scores 55 and 50. Both have a five-point gap and receive a D / I reading, yet their scores on each of those dimensions differ by 30 points."
        }
      ]
    },
    {
      id: "disc-examples",
      variant: "comparisonCards",
      label: "Same top score, different readings",
      title: "How do you read your DISC results?",
      lead: "Your highest score identifies the behavior you reported most often. Compare each remaining score with that one. Then recall a recent collaboration. What did you actually do first?",
      blocks: [
        {
          type: "profileCases",
          items: [
            {
              sample: "single-d",
              title: "D · Make a decision",
              text: "D leads by 20 points. After your last decision, who had room to change the plan?"
            },
            {
              sample: "tied-d-i",
              title: "D / I · Propose and invite",
              text: "D leads I by five points. Whose feedback changed your proposal before the decision?"
            },
            {
              sample: "tied-d-i-s-c",
              title: "All close · Check the setting",
              text: "The range is five points. To tell the styles apart, compare a routine handoff with an urgent request."
            }
          ]
        },
        {
          type: "note",
          title: "Browse earlier combination guides",
          text: "The links below describe tied counts in the 24-item edition. A close group in this edition may still have a single highest score."
        },
        {
          type: "links",
          items: [
            {
              label: "D / I",
              href: "/en/tests/explore/disc/results/tied-d-i"
            },
            {
              label: "D / S",
              href: "/en/tests/explore/disc/results/tied-d-s"
            },
            {
              label: "D / C",
              href: "/en/tests/explore/disc/results/tied-d-c"
            },
            {
              label: "I / S",
              href: "/en/tests/explore/disc/results/tied-i-s"
            },
            {
              label: "I / C",
              href: "/en/tests/explore/disc/results/tied-i-c"
            },
            {
              label: "S / C",
              href: "/en/tests/explore/disc/results/tied-s-c"
            },
            {
              label: "D / I / S",
              href: "/en/tests/explore/disc/results/tied-d-i-s"
            },
            {
              label: "D / I / C",
              href: "/en/tests/explore/disc/results/tied-d-i-c"
            },
            {
              label: "D / S / C",
              href: "/en/tests/explore/disc/results/tied-d-s-c"
            },
            {
              label: "I / S / C",
              href: "/en/tests/explore/disc/results/tied-i-s-c"
            },
            {
              label: "D / I / S / C",
              href: "/en/tests/explore/disc/results/tied-d-i-s-c"
            }
          ]
        }
      ]
    },
    {
      id: "disc-stories",
      variant: "showcaseGrid",
      "label": "Can one action reveal a pattern?",
      "title": "What can eight historical records teach us about DISC?",
      "lead": "Benjamin Franklin urged delegates to sign the U.S. Constitution. James Wilson read the speech aloud for him. Who proposed the next step, and who addressed the room? You can see why it helps to look at more than one DISC score. Two sample profiles both score 83.3 on D, yet their I scores differ by 15 points.",
      "blocks": [
        {
          "type": "portraits",
          "items": [
            {
              "personId": "benjamin-franklin",
              "evidenceId": "e1",
              "displayName": "Franklin",
              "interest": "Recommend a decision",
              "activity": "Franklin’s speech acknowledged doubts and urged delegates to sign. James Wilson read it aloud for him.",
              "prompt": "When details remain unsettled, what step would you suggest first?"
            },
            {
              "personId": "florence-nightingale",
              "evidenceId": "e1",
              "displayName": "Nightingale",
              "interest": "Make a contrast visible",
              "activity": "Nightingale used colors to distinguish causes of death in two charts covering consecutive years.",
              "prompt": "To draw attention to a change, do you lead with the conclusion or show the figures side by side?"
            },
            {
              "personId": "ada-lovelace",
              "evidenceId": "e2",
              "displayName": "Lovelace",
              "interest": "Discuss a problem in writing",
              "activity": "Letters between Lovelace and De Morgan document her studies from geometry to calculus.",
              "prompt": "When asking for help, how do you explain where you got stuck?"
            },
            {
              "personId": "marie-curie",
              "evidenceId": "e1",
              "displayName": "Marie Curie",
              "interest": "Investigate a discrepancy",
              "activity": "Pitchblende was more radioactive than expected. The Curies separated it into fractions and measured each one.",
              "prompt": "When a result surprises you, what do you check first?"
            },
            {
              "personId": "leonardo-da-vinci",
              "evidenceId": "e2",
              "displayName": "Leonardo",
              "interest": "Identify unfinished work",
              "activity": "Leonardo left Florence with his altarpiece unfinished. Lippi later painted for the same altar.",
              "prompt": "If you leave a project early, how do you tell the next person what remains?"
            },
            {
              "personId": "charles-darwin",
              "evidenceId": "e2",
              "displayName": "Darwin",
              "interest": "Present independent work",
              "activity": "Lyell and Hooker arranged for separate work by Darwin and Wallace to be read at the same meeting.",
              "prompt": "When two people reach similar ideas independently, how do you credit each contribution?"
            },
            {
              "personId": "cai-lun",
              "evidenceId": "e1",
              "displayName": "Cai Lun",
              "interest": "Present a result",
              "activity": "The Book of the Later Han describes Cai making paper from bark, hemp scraps, cloth and fishing nets and presenting it to the court.",
              "prompt": "Do you show a prototype first or explain the process?"
            },
            {
              "personId": "james-watt",
              "evidenceId": "e1",
              "displayName": "James Watt",
              "interest": "Separate competing demands",
              "activity": "Watt’s separate condenser let steam condense while the cylinder stayed hot.",
              "prompt": "When two requirements conflict, do you prioritize one or try to separate them?"
            }
          ]
        },
        {
          "type": "cards",
          "title": "How can you compare an episode with your DISC results?",
          "columns": 3,
          "items": [
            {
              "title": "Name the action",
              "text": "What did you say when the discussion stalled? Perhaps, “Let’s try it for a day and check tomorrow.”"
            },
            {
              "title": "Find an exception",
              "text": "When did you wait for a teammate to finish before suggesting a way forward?"
            },
            {
              "title": "Compare conditions",
              "text": "What changed in the deadline, roles or authority to decide? Which response was more common over the last three months?"
            }
          ]
        }
      ]
    },
    {
      id: "questionnaire-method",
      variant: "scoring",
      "label": "From raw totals to a 0–100 scale",
      "title": "How are DISC scores calculated?",
      "lead": "After all 60 questions are answered, D, I, S and C are scored separately. Each dimension has 15 items, 11 scored directly and four in reverse.",
      "blocks": [
        {
          "type": "transformScore",
          "steps": [
            {
              "label": "Align the scoring direction",
              "text": "The five frequency options run from 1 to 5. A direct item keeps the value you choose. A reverse item subtracts it from 6. Choosing “Rarely” (2) gives 2 points on a direct item and 4 on a reverse item. Respond to each statement as written."
            },
            {
              "label": "Add the 15 items for one dimension",
              "text": "Each scored response is worth 1 to 5 points. In this example, ten D items contribute 4 points each and five contribute 5 each. That gives a raw total of 65."
            },
            {
              "label": "Rescale the total to 0–100",
              "text": "The lowest possible total is 15 and the highest is 75. Subtract 15, divide by the span of 60 and multiply by 100. A raw total of 65 becomes approximately 83.3."
            }
          ],
          "result": "10 × 4 + 5 × 5 = 65"
        }
      ]
    },
    {
      id: "disc-context",
      variant: "stageComparison",
      "label": "A new role, a different result?",
      "title": "Can DISC behavior change with your work environment?",
      "lead": "While planning an event, you might set dates and assign tasks. During final checks, you might compare the guest list with registration forms line by line. Which job took more of your time in the past three months? That can shape the examples you recall when rating frequency.",
      "blocks": [
        {
          "type": "contextComparison",
          "items": [
            {
              "sample": "single-d",
              "title": "Planning",
              "text": "Set dates and assign tasks"
            },
            {
              "sample": "single-c",
              "title": "Final review",
              "text": "Check names and versions"
            }
          ]
        },
        {
          "type": "links",
          "items": [
            {
              "href": "/en/articles/disc-behavior-under-work-pressure",
              "label": "Behavior under pressure"
            }
          ]
        },
        {
          "type": "cards",
          "columns": 2,
          "items": [
            {
              "title": "Check the version and units",
              "text": "The older 24-item form counted choices between pairs. The 60-item form gives four frequency scores. Subtracting one kind of score from the other has no useful interpretation."
            },
            {
              "title": "Check opportunities to act",
              "text": "You chaired six meetings last month but only attended one this month. Compare two meetings you chaired and ask when you first suggested a plan."
            }
          ]
        }
      ]
    },
    {
      id: "disc-cooperation",
      variant: "toolsCompare",
      label: "Teamwork",
      title: "How can you use DISC in a team conversation?",
      lead: " If D stands out and you tend to open meetings with a proposal, pause for a minute to ask about concerns. Afterwards, look for a suggestion that changed your plan.",
      blocks: [
        {
          type: "table",
          title: "Six assessments compared by length, focus and use",
          columns: [
            "Assessment and items",
            "Your question",
            "What to look at",
            "Practical use"
          ],
          rows: [
            [
              "DISC · 60",
              "How do I usually work with others?",
              "Self-rated frequency of four kinds of behaviour",
              "Adjust how you ask for input or assign work"
            ],
            [
              "Big Five · 90",
              "What tendencies carry across settings?",
              "Five continuous traits and their facets",
              "Compare planning habits at home and at work"
            ],
            [
              "MBTI · 36 / 144",
              "How do I take in information and decide?",
              "Four preference pairs and type descriptions",
              "Discuss whether to start with details or the big picture"
            ],
            [
              "Enneagram · 105",
              "Why does the same issue keep bothering me?",
              "Possible motives and candidate types",
              "Reflect on what drives repeated checking"
            ],
            [
              "Holland · 60",
              "What activities appeal to me?",
              "Six vocational interests",
              "Choose a project task to try"
            ],
            [
              "Career planning · 94",
              "Which paths merit a closer look?",
              "Interests and practical constraints",
              "Shortlist options and questions to investigate"
            ]
          ]
        },
        {
          type: "links",
          items: [
            {
              href: "/en/articles/disc-d-vs-c-project-decision",
              label: "D and C on release criteria"
            },
            {
              href: "/en/articles/disc-i-and-s-meeting-follow-through",
              label: "I and S on follow-through"
            },
            {
              href: "/en/articles/disc-delegation-brief-for-managers",
              label: "Write a delegation brief"
            }
          ]
        }
      ]
    },
    {
      id: "disc-steps",
      variant: "steps",
      "label": "From your answers to your DISC report",
      "title": "How do I take the 60-question DISC test?",
      "lead": "Set aside 5–8 minutes and think about working with others over the past three months. The 60 questions appear one at a time. Each selection takes you to the next question. No account is needed. Your D, I, S and C scores and a basic interpretation are free.",
      "blocks": [
        {
          "type": "cards",
          "columns": 3,
          "items": [
            {
              "title": "Choose how often you do it",
              "text": "Choose one of five options from “Almost never” to “Almost always”. If you act differently at home and at work, pick one familiar setting and keep it in mind throughout.",
              "fields": [
                {
                  "label": "Try the first question",
                  "text": "“When no one has picked up a new task, I suggest a first step.” Think back to the last few tasks. If you spoke up once last week but usually wait for others, “Rarely” might fit."
                }
              ]
            },
            {
              "title": "Review and submit",
              "text": "Use “Previous” to change your answer. After question 60, select any question number to edit your response before submitting. The system reverses the relevant items, then converts each set of 15 responses to a score from 0 to 100.",
              "link": {
                "href": "#questionnaire-method",
                "label": "See how scoring works"
              }
            },
            {
              "title": "Compare your top scores",
              "text": "Look for behaviours you report about as often as your most frequent one. At your last meeting, did you invite feedback after proposing a plan? An optional one-time purchase adds more scenarios and communication exercises.",
              "fields": [
                {
                  "label": "Sample report",
                  "text": "D scores 83.3 and I scores 78.3 in the public example. With just five points between them, the report reads taking action and inviting input together."
                }
              ]
            }
          ],
          "variant": "steps"
        },
        {
          "type": "start",
          "reassurance": "5–8 minutes · No account needed · Four scores free"
        }
      ],
      tone: "dark"
    },
    {
      id: "questionnaire-reading-scope",
      variant: "evidenceBoundary",
      label: "Score gaps and interpretation",
      title: "How close do DISC scores need to be to appear together?",
      lead: "FermatMind reads any dimension within 6.25 points of the highest score alongside it. With D at 80 and I at 75, the five-point gap puts both in the interpretation. D still leads.",
      blocks: [
        {
          type: "stepRuler",
          title: "Gap from the top · Detail from 0 to 10 points",
          inside: "Grouped · 0–3 raw points",
          outside: "Outside · 4 or more raw points",
          caption: "Circles mark scores read together. Squares fall outside the group. A gap of three raw points converts to 5, while four gives about 6.67 and crosses the gold line."
        },
        {
          type: "note",
          title: "Does a new combination mean your behaviour changed?",
          text: "Moving one answer by one step can shift I across the cutoff. The rule selects report text. It cannot tell you whether a difference exceeds measurement error or reflects a meaningful change."
        },
        {
          type: "note",
          title: "Does 80 put you ahead of 80% of people?",
          text: "An 80 marks a position on the scale. FermatMind DISC60 has no published representative norms for population rankings. Scores cannot tell you who would lead a team best."
        },
      ]
    },
    {
      id: "disc-evidence",
      variant: "actionPlan",
      label: "Evidence and practice",
      "title": "How accurate is an online DISC test? Can it predict job performance?",
      "lead": "Your answers describe how often you recall working in particular ways over the past three months. Four self-ratings cannot tell you whether you’ll meet a deadline or lead a team well. FermatMind has no published representative norms, reliability coefficients or job performance prediction data for DISC60.",
      "blocks": [
        {
          "type": "evidenceScope",
          "items": [
            {
              "title": "Can you compare different formats directly?",
              "sample": "103 students",
              "contrast": "The same undergraduates completed both DISCUS versions",
              "finding": "The ipsative version compares tendencies within a person. The normative version rates each separately. The two versions did not yield equivalent results.",
              "limit": "If you took the earlier paired-choice test, keep those counts separate from today’s frequency scores. Subtracting one from the other cannot measure progress.",
              "source": {
                "href": "https://doi.org/10.1111/1467-9450.00253",
                "label": "Martinussen et al. (2001)"
              }
            },
            {
              "title": "Does reversing an item prevent bias?",
              "sample": "700 respondents",
              "contrast": "Two kinds of items in the MFI-20 fatigue questionnaire",
              "finding": "Comparing sets with consistent and mixed wording, the authors found no evidence that reversed wording prevented response bias.",
              "limit": "For “When plans change suddenly, I wait for someone to tell me what to do next”, rate how often you wait. The system handles the scoring direction.",
              "source": {
                "href": "https://doi.org/10.1371/journal.pone.0068967",
                "label": "van Sonderen et al. (2013)"
              }
            }
          ]
        },
        {
          "type": "note",
          "title": "What makes a handoff clear?",
          "text": "If you often propose the plan but leave people wondering who owns the task, agree on these four points before the meeting ends. Ask the person taking over to recap the next day and compare notes."
        },
        {
          type: "readingList",
          title: "Sources cited in earlier guides",
          references: [
            {
              href: "https://www.everythingdisc.com/EverythingDiSC/media/SiteFiles/Assets/History/Everything-DiSC-Research-Report.pdf",
              label: "Wiley · Everything DiSC Research Report"
            },
            {
              href: "https://doi.org/10.1111/1467-9450.00253",
              label: "Martinussen et al. · Validation of an ipsative personality measure (DISCUS)"
            },
            {
              href: "https://inskru.com/idea/-Mo92H9lGEhATD1OwjvT/",
              label: "Inskru · Classroom activity using four animal names"
            }
          ]
        }
      ]
    },
    {
      id: "disc-questions",
      variant: "faq",
      label: "Before you start",
      title: "DISC test FAQ",
      lead: "Eight common questions about free results, reading your scores and retaking DISC after a job change.",
      blocks: []
    }
  ],
  faq: [
    {
      question: "Is the DISC test free? What results do I get?",
      answer: "For this DISC personality test, think about how you’ve worked with others over the past three months. You can answer all 60 questions without registering or giving an email address. Your D, I, S and C scores, style combination and basic interpretation are free. An optional one-time purchase adds a detailed report with workplace scenarios and communication exercises.",
    },
    {
      question: "How long does the free DISC personality quiz take, and can I finish later?",
      answer: "Allow 5–8 minutes for 60 questions. If browser storage is available, unfinished answers stay in this tab for up to 24 hours after the last save. Refreshing usually works, but closing the tab, switching accounts or changing devices may lose your progress.",
    },
    {
      question: "Does a DISC score of 75 put me in the 75th percentile?",
      answer: "No. On FermatMind DISC, 75 means your average across the 15 items for that dimension was 4 after adjusting for scoring direction. Each dimension has its own 0–100 scale. The scores can add up to more than 100 and don’t give a population rank.",
    },
    {
      question: "My DISC profile shows D and I together. Did I score equally on both?",
      answer: "Not necessarily. Say you scored 80 on D and 75 on I, with S and C both below 70. D leads, but I is within 6.25 points of it, so the report discusses both. You might push for a decision and ask for input along the way. Check all four scores before choosing a label. A tie requires equal raw totals.",
    },
    {
      question: "Do four similar scores mean I’m equally skilled in every area?",
      answer: "You rated the four behaviours as similarly frequent. That alone tells you little about your range of skills. Check whether the scores cluster high, low or in the middle. Then recall a meeting with no assigned roles. Did you propose a plan, invite input or volunteer to help?",
    },
    {
      question: "Should I use DISC scores to make hiring decisions?",
      answer: "Avoid using DISC scores as a hiring cutoff. A high D score means someone reports often moving decisions forward. To assess leadership, ask how the candidate divided work when a project fell behind, then examine work samples and outcomes.",
    },
    {
      question: "Does FermatMind use the same questions as Everything DiSC®?",
      answer: "FermatMind DISC is a separate product with 60 original behaviour-frequency questions, its own scoring rules and its own report. Shared letters don’t make the scores interchangeable. If a training course requires a particular assessment, check the version with the organiser.",
    },
    {
      question: "When should I retake DISC after changing jobs?",
      answer: "Your scores can shift as responsibilities and teammates change. There’s no required retest schedule. To explore your new role, consider waiting until you have about three months of examples. Before comparing reports, check that you took the same version and note what changed at work.",
    },
  ],
  closing: {
    title: "Think of a time you worked with others",
    subtitle: "Use examples from the past three months to answer 60 questions in about 5–8 minutes. Get your four scores, style combination and a basic interpretation for free.",
    trustBadges: [
      "60 questions",
      "Free core results",
      "No sign-up"
    ]
  }
};
