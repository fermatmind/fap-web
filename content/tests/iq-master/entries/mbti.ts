import type { Copy } from "@/components/tests/mbti/copy";

// Existing locale dictionaries remain the single source for prose and FAQ.
export function tables(t: Copy["body"]) {
  const jobColumns = [t.role, t.strength, t.strain, t.interview];
  const jobs = [
    [
      "INTJ",
      t.intjRole,
      "computer-systems-analysts",
      t.intjStrength,
      t.intjStrain,
      t.intjInterview,
    ],
    [
      "INTP",
      t.intpRole,
      "data-scientists",
      t.intpStrength,
      t.intpStrain,
      t.intpInterview,
    ],
    [
      "ENTJ",
      t.entjRole,
      "project-management-specialists",
      t.entjStrength,
      t.entjStrain,
      t.entjInterview,
    ],
    [
      "ENTP",
      t.entpRole,
      "management-analysts",
      t.entpStrength,
      t.entpStrain,
      t.entpInterview,
    ],
    [
      "INFJ",
      t.infjRole,
      "school-and-career-counselors",
      t.infjStrength,
      t.infjStrain,
      t.infjInterview,
    ],
    [
      "INFP",
      t.infpRole,
      "editors",
      t.infpStrength,
      t.infpStrain,
      t.infpInterview,
    ],
    [
      "ENFJ",
      t.enfjRole,
      "training-and-development-specialists",
      t.enfjStrength,
      t.enfjStrain,
      t.enfjInterview,
    ],
    [
      "ENFP",
      t.enfpRole,
      "public-relations-specialists",
      t.enfpStrength,
      t.enfpStrain,
      t.enfpInterview,
    ],
    [
      "ISTJ",
      t.istjRole,
      "accountants-and-auditors",
      t.istjStrength,
      t.istjStrain,
      t.istjInterview,
    ],
    [
      "ISFJ",
      t.isfjRole,
      "registered-nurses",
      t.isfjStrength,
      t.isfjStrain,
      t.isfjInterview,
    ],
    [
      "ESTJ",
      t.estjRole,
      "logisticians",
      t.estjStrength,
      t.estjStrain,
      t.estjInterview,
    ],
    [
      "ESFJ",
      t.esfjRole,
      "meeting-convention-and-event-planners",
      t.esfjStrength,
      t.esfjStrain,
      t.esfjInterview,
    ],
    [
      "ISTP",
      t.istpRole,
      "automotive-service-technicians-and-mechanics",
      t.istpStrength,
      t.istpStrain,
      t.istpInterview,
    ],
    [
      "ISFP",
      t.isfpRole,
      "graphic-designers",
      t.isfpStrength,
      t.isfpStrain,
      t.isfpInterview,
    ],
    [
      "ESTP",
      t.estpRole,
      "sales-managers",
      t.estpStrength,
      t.estpStrain,
      t.estpInterview,
    ],
    [
      "ESFP",
      t.esfpRole,
      "photographers",
      t.esfpStrength,
      t.esfpStrain,
      t.esfpInterview,
    ],
  ] as const;
  const nav = [
    {
      id: "what-is-mbti",
      label: t.navDefinition,
    },
    {
      id: "assessment-explore",
      label: t.navAtlas,
    },
    {
      id: "mbti-people",
      label: t.navPeople,
    },
    {
      id: "mbti-variants",
      label: t.navDistribution,
    },
    {
      id: "everyday",
      label: t.navCareers,
    },
    {
      id: "mbti-relationships",
      label: t.navRelations,
    },
    {
      id: "method-and-evidence",
      label: t.navRetest,
    },
    {
      id: "read-report",
      label: t.navReport,
    },
    {
      id: "mbti-evidence",
      label: t.navEvidence,
    },
    {
      id: "assessment-faq",
      label: t.navTools,
    },
  ];

  return { nav, jobs, jobColumns };
}
