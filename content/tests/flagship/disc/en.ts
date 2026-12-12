import type { DiscFlagshipContent } from "../schema";

export const discEn: DiscFlagshipContent = {
  locale: "en",
  brand: "DISC work styles",
  title: "Free DISC Assessment — 60 Questions and Four Work Style Scores",
  description: "Take a free 60-question DISC assessment in about 5–8 minutes. See four work style scores and what close scores mean. No sign-up required. A detailed report is optional.",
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
    eyebrow: "60 questions · Self-assessment",
    title: "Free DISC Assessment",
    subtitle: "What do you do when a team gets stuck?",
    subtitlePlacement: "outside",
    intro: "Think back over three months of working with others. Do you set a deadline, invite ideas, check on a teammate or verify a detail? See which habits tend to show up together.",
    secondaryCta: {
      href: "/en/reports/samples/disc?version=2",
      label: "Explore a sample report"
    },
    trustBadges: [
      "No sign-up",
      "Free core results",
      "About 5–8 minutes"
    ]
  },
  start: "Start the free DISC test",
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
      label: "Your results",
      title: "What will your DISC report show?",
      lead: "Your free results show four scores and a brief reading of your most frequent behaviors. Try the sample to see how a close pair can lead to a useful question about your last meeting.",
      blocks: [
        {
          type: "profilePreview",
          title: "Fictional report · D and I",
          checklist: [
            "Each scale runs from 0 to 100. All four scores can be high or low together.",
            "Read the top score and the gap. The last time you proposed a plan, how much room did you leave for a reply?",
            "A one-time purchase adds more examples, communication exercises and a PDF."
          ],
          caption: "D scores 83.3 and I scores 78.3. Read them together because they are five points apart. D still leads."
        }
      ]
    },
    {
      id: "questionnaire-purpose",
      variant: "structure",
      label: "Scope",
      title: "What does DISC measure here?",
      lead: "FermatMind uses four scales to describe how often you report a behavior. Each item asks about one action, from almost never to almost always. Each of the five settings covers all four scales.",
      blocks: [
        {
          type: "modules",
          label: "60 items · 3 per setting for each style",
          items: [
            {
              title: "D · Drive",
              text: "How do you turn a decision into action?",
              count: 15,
              countLabel: "15 items"
            },
            {
              title: "I · Influence",
              text: "How do you bring ideas into a discussion?",
              count: 15,
              countLabel: "15 items"
            },
            {
              title: "S · Steadiness",
              text: "How do you keep a pace others can sustain?",
              count: 15,
              countLabel: "15 items"
            },
            {
              title: "C · Careful checking",
              text: "How do you check that the work meets the brief?",
              count: 15,
              countLabel: "15 items"
            }
          ]
        },
        {
          type: "cards",
          columns: 2,
          items: [
            {
              title: "Choose a recent example",
              text: "Think of a kickoff, discussion, handoff, change of plan or final check. Which one can you recall in detail?"
            },
            {
              title: "Keep the result in context",
              text: "These self-ratings cannot diagnose a condition, screen applicants or rank ability.",
              link: {
                href: "#questionnaire-method",
                label: "See the scoring steps"
              }
            }
          ]
        }
      ]
    },
    {
      id: "disc-directions",
      variant: "dimensionSpectrum",
      label: "Four styles",
      title: "How do the four styles show up in one meeting?",
      lead: "Your event opens for registration on Friday and a volunteer drops out. One person could ask all four questions. Which did you ask last time, and which did you miss?",
      blocks: [
        {
          type: "cards",
          columns: 4,
          items: [
            {
              title: "What can we decide today?",
              text: "Set the opening time. Check who can change the registration cap.",
              badge: "D · Drive",
              link: {
                href: "/en/tests/explore/disc/results/single-d",
                label: "Guide to D"
              }
            },
            {
              title: "What else could work?",
              text: "Offer one alternative and invite someone who has yet to speak.",
              badge: "I · Influence",
              link: {
                href: "/en/tests/explore/disc/results/single-i",
                label: "Guide to I"
              }
            },
            {
              title: "Who can cover the shift?",
              text: "Ask when people are free and allow time for a handoff.",
              badge: "S · Steadiness",
              link: {
                href: "/en/tests/explore/disc/results/single-s",
                label: "Guide to S"
              }
            },
            {
              title: "How do we verify the list?",
              text: "Submit a trial entry. Check the limit against the announcement.",
              badge: "C · Checks",
              link: {
                href: "/en/tests/explore/disc/results/single-c",
                label: "Guide to C"
              }
            }
          ]
        },
        {
          type: "note",
          title: "A note on earlier guides",
          text: "The four guides here and the combination guides below retain examples of counts from the 24-item edition. Use the separate scores and score gaps for this 60-item edition."
        }
      ]
    },
    {
      id: "disc-framework",
      variant: "framework",
      label: "How it works",
      title: "How do 60 answers lead to 15 possible readings?",
      lead: "We keep all four scores and use the distance from the highest score to select a reading. Two people with the same combination can have very different scores and habits.",
      blocks: [
        {
          type: "funnel",
          items: [
            {
              title: "60 actions",
              text: "Rate each action over the past three months."
            },
            {
              title: "4 separate scores",
              text: "Each set of 15 items has its own 0–100 scale."
            },
            {
              title: "15 combinations",
              text: "Four singles, six pairs, four trios and one group of four."
            }
          ],
          sources: [
            {
              title: "The framework",
              text: "DISC gives you terms for discussing how people organize work and share ideas."
            },
            {
              title: "This edition",
              text: "FermatMind developed these items and grouping rules. Research on the separate Everything DiSC® assessment cannot validate this version."
            }
          ]
        }
      ]
    },
    {
      id: "disc-examples",
      variant: "comparisonCards",
      label: "Fictional reports · 0–100",
      title: "What if several scores are close?",
      lead: "These examples use the same scale. Compare every score directly with the highest. A chain of small gaps between neighbors can hide a much larger gap from the top.",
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
      label: "From the archives",
      title: "Can one action reveal a person’s style?",
      lead: "Open a portrait to check the historical record. A documented action tells us what happened on one occasion. It cannot supply a person's DISC answers or type.",
      blocks: [
        {
          type: "portraits",
          items: [
            {
              personId: "benjamin-franklin",
              evidenceId: "e1",
              interest: "Voicing reservations",
              activity: "In 1787, Franklin expressed doubts in a speech and urged delegates to sign the shared text."
            },
            {
              personId: "florence-nightingale",
              evidenceId: "e1",
              interest: "Making comparisons visible",
              activity: "Nightingale used two diagrams to distinguish causes of death across successive years."
            },
            {
              personId: "ada-lovelace",
              evidenceId: "e2",
              interest: "Learning by correspondence",
              activity: "Lovelace studied mathematics by correspondence with De Morgan, covering geometry and calculus."
            },
            {
              personId: "marie-curie",
              evidenceId: "e1",
              interest: "Checking an anomaly",
              activity: "When ore proved more radioactive than expected, the Curies separated and measured its components."
            },
            {
              personId: "leonardo-da-vinci",
              evidenceId: "e2",
              interest: "An unfinished commission",
              activity: "Leonardo left Florence with the commissioned panel unfinished. Lippi later painted for the same altar."
            },
            {
              personId: "charles-darwin",
              evidenceId: "e2",
              interest: "Sharing the record",
              activity: "In 1858, work by Darwin and Wallace was presented at the same meeting."
            },
            {
              personId: "cai-lun",
              evidenceId: "e1",
              interest: "Reporting a trial",
              activity: "The Book of the Later Han records that Cai Lun made paper from several materials and reported it to court."
            },
            {
              personId: "james-watt",
              evidenceId: "e1",
              interest: "Separating conflicting requirements",
              activity: "Watt used a separate condenser so steam could condense while the cylinder stayed hot."
            }
          ]
        },
        {
          type: "note",
          title: "Try it on your own work",
          text: "Write down one thing you said in a meeting and what happened next. Can you find both in the minutes?"
        }
      ]
    },
    {
      id: "questionnaire-method",
      variant: "scoring",
      label: "Scoring",
      title: "How do 15 responses become one score?",
      lead: "Each style has 11 direct and four reverse-scored items. Align their scoring directions before adding. Follow the sample D total of 65 through the calculation.",
      blocks: [
        {
          type: "transformScore",
          steps: [
            {
              label: "01 · Reverse",
              text: "Keep direct ratings from 1 to 5. For reverse items, subtract the rating from 6. A 2 becomes 4."
            },
            {
              label: "02 · Add",
              text: "Add the 15 ratings for one style. The total runs from 15 to 75."
            },
            {
              label: "03 · Rescale",
              text: "Subtract 15, divide by 60 and multiply by 100. Display one decimal place."
            }
          ],
          result: "D = (65 − 15) ÷ 60 × 100 ≈ 83.3"
        },
        {
          type: "note",
          title: "Check for blanks",
          text: "All 60 responses are required. If you chose the same option repeatedly, check whether the wording changed direction."
        }
      ]
    },
    {
      id: "disc-context",
      variant: "stageComparison",
      label: "Context matters",
      title: "What changes when the assignment changes?",
      lead: "Compare two fictional reports on the same scale. Imagine organizing an event and later reviewing it for release. Which actions would each role let you practice? These are illustrative cases, not tracking data.",
      blocks: [
        {
          type: "contextComparison",
          items: [
            {
              sample: "single-d",
              title: "Planning · Assign the work",
              text: "D is 83.3. With a deadline approaching, how often do you name an owner?"
            },
            {
              sample: "single-c",
              title: "Review · Check the details",
              text: "C is 83.3. Before release, how often do you get to check versions and names?"
            }
          ]
        },
        {
          type: "links",
          items: [
            {
              href: "/en/articles/disc-behavior-under-work-pressure",
              label: "DISC under pressure"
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
      lead: "Pick a stalled task and ask what information the other person needs next. Even with similar scores, you may prefer different ways of working together.",
      blocks: [
        {
          type: "table",
          title: "Three checks before registration opens",
          columns: [
            "Sticking point",
            "Ask this",
            "Record"
          ],
          rows: [
            [
              "Waiting for a decision",
              "When is the latest we can decide?",
              "Decision owner and time"
            ],
            [
              "Missing feedback",
              "What haven’t you had a chance to comment on?",
              "One suggested change"
            ],
            [
              "Risk of an omission",
              "Who can take over the final list check?",
              "Handoff time and version"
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
      label: "Taking the test",
      title: "How do I take the test in about 5–8 minutes?",
      lead: "Timing is an estimate. There are 10 groups of six questions. Think of the last three months and leave a moment to review uncertain answers.",
      blocks: [
        {
          type: "cards",
          columns: 3,
          items: [
            {
              title: "Choose a setting",
              text: "Picture the people and the work you shared."
            },
            {
              title: "Rate frequency",
              text: "Choose one rating per item. Go back to edit and fill any gaps."
            },
            {
              title: "Read your results",
              text: "Submit for four free scores and choose a situation to practice in."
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
      label: "Score gaps",
      title: "How close do two scores have to be?",
      lead: "FermatMind groups scores within 6.25 points of the highest. Only equal raw totals are ties. Grouping uses the original totals before rounding.",
      blocks: [
        {
          type: "stepRuler",
          title: "Gap from the top · Detail from 0 to 10 points",
          inside: "Grouped · 0–3 raw points",
          outside: "Outside · 4 or more raw points",
          caption: "One raw point is about 1.6667 scale points. Three give a gap of 5. Four give about 6.67, past the 6.25 cutoff. Tick labels round to two decimal places."
        },
        {
          type: "note",
          title: "A small shift can change the group",
          text: "The cutoff selects reading material. It does not measure error or statistical significance. Near the boundary, compare scores and examples of what you did."
        }
      ]
    },
    {
      id: "disc-evidence",
      variant: "actionPlan",
      label: "Evidence and practice",
      title: "What should I check before acting on a score?",
      lead: "Two studies illustrate why format and wording matter. They studied other questionnaires and cannot establish reliability, validity or population norms for FermatMind DISC60.",
      blocks: [
        {
          type: "evidenceScope",
          items: [
            {
              title: "Response formats matter",
              sample: "103 undergraduates · DISCUS",
              contrast: "Ipsative and normative versions",
              finding: "Results were not equivalent",
              limit: "Read older counts separately from frequency scores. Their difference cannot measure progress.",
              source: {
                href: "https://doi.org/10.1111/1467-9450.00253",
                label: "Martinussen et al. (2001)"
              }
            },
            {
              title: "Read reversed wording carefully",
              sample: "700 respondents · MFI-20 fatigue scale",
              contrast: "Same-direction and mixed wording",
              finding: "No evidence of bias prevention",
              limit: "Read the full item before rating it. Reverse scoring cannot guarantee accuracy.",
              source: {
                href: "https://doi.org/10.1371/journal.pone.0068967",
                label: "van Sonderen et al. (2013)"
              }
            }
          ]
        },
        {
          type: "note",
          title: "Keep a handoff note",
          text: "After your next meeting, write who will do what by when. Ask the owner to say it back. Compare the note with actual progress two days later and revise one unclear line."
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
      label: "FAQ",
      title: "Questions about the test and report",
      lead: "Check how progress is saved, what is free and where the scores can help.",
      blocks: []
    }
  ],
  faq: [
    {
      question: "Is the DISC test free?",
      answer: "No sign-up or email is required. All four scores, your combination and a brief explanation are free. You can buy a detailed report for this attempt."
    },
    {
      question: "Can I refresh and continue?",
      answer: "If browser storage is available, unfinished responses can be restored in this tab for up to 24 hours. Closing it or switching devices can interrupt recovery."
    },
    {
      question: "Does 75 mean the 75th percentile?",
      answer: "No. A 75 means the average scored response was 4 on that scale. Each score is calculated separately, so the four need not add up to 100."
    },
    {
      question: "Are close scores ties?",
      answer: "Only identical raw totals tie. You can read close scores together while keeping the exact order visible."
    },
    {
      question: "What if all four scores are close?",
      answer: "The answers show little separation. Look at the roles you took on. A narrow range alone cannot establish versatility or skill."
    },
    {
      question: "Can I use this to hire someone?",
      answer: "No. Use it to discuss communication and handoffs. It cannot establish job suitability or provide a clinical diagnosis."
    },
    {
      question: "Is this Everything DiSC®?",
      answer: "This is FermatMind’s own 60-item self-assessment of behavior frequency. Everything DiSC® is a separate product."
    }
  ],
  closing: {
    title: "Start with a real collaboration",
    subtitle: "Think of a recent shared task and rate what you usually did.",
    trustBadges: [
      "No sign-up",
      "Free core results",
      "About 5–8 minutes"
    ]
  }
};
