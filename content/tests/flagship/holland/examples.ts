export const hollandRoles = [
  ["electricians", "电工", "Electrician", "電工"],
  ["data-scientists", "数据科学家", "Data scientist", "資料科學家"],
  ["graphic-designers", "平面设计师", "Graphic designer", "平面設計師"],
  ["educational-guidance-and-career-counselors-and-advisors", "教育指导及生涯咨询顾问", "Career counselor", "生涯輔導顧問"],
  ["insurance-sales-agents", "保险销售代理人", "Insurance sales agent", "保險業務員"],
  ["loan-interviewers-and-clerks", "贷款面谈员和文员", "Loan interviewer or clerk", "貸款面談員與事務人員"],
] as const;

export const flatExampleScores = { I: 65, A: 62.5, R: 60, S: 57.5, E: 55, C: 52.5 } as const;
// Fixed public IAR sample, in RIASEC order.
export const iarExampleScores = [70, 75, 75, 57.5, 22.5, 0] as const;
