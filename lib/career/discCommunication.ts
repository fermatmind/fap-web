// Reflection prompts for the existing job-detail next steps, independent of fit scores.
type Prompt = Record<"zh" | "zh-TW" | "en", string>;

export const discCommunication: Partial<Record<string, Prompt>> = {
  "data-scientists": {
    zh: "向不熟悉模型的同事解释预测时，你会先说结论，还是先讲清哪些情况不适用？",
    "zh-TW": "向不熟悉模型的同事說明預測時，你會先講結論，還是先說明哪些情況不適用？",
    en: "When explaining a forecast to a colleague who doesn’t work with models, do you start with the prediction or its limits?",
  },
  "human-resources-specialists": {
    zh: "员工对新制度有疑问时，你会怎样听取顾虑、解释规定？",
    "zh-TW": "同事對新規定有疑問時，你會怎麼聽取顧慮、說明做法？",
    en: "How would you hear out an employee’s concerns while explaining a new policy?",
  },
  "industrial-engineers": {
    zh: "调整生产流程前，你会怎样和一线班组核对瓶颈、讨论改法？",
    "zh-TW": "調整產線流程前，你會怎麼和現場同仁確認瓶頸、討論改善方式？",
    en: "How would you ask a production crew about a bottleneck before proposing a change?",
  },
  logisticians: {
    zh: "一批货要晚到，你会怎样和仓库、承运商确认新的交接时间？",
    "zh-TW": "貨物延遲到貨時，你會怎麼和倉庫、物流業者敲定新的交接時間？",
    en: "A shipment is late. How would you agree on a new handoff time with the warehouse and carrier?",
  },
  "occupational-therapists": {
    zh: "训练在家里遇到困难时，你会怎样询问家属，弄清哪一步需要帮助？",
    "zh-TW": "個案回家練習時遇到困難，你會怎麼請家屬描述哪一步需要協助？",
    en: "How would you ask a family member which part of a daily routine is proving difficult at home?",
  },
  "operations-research-analysts": {
    zh: "一个方案省钱，另一个更快，你会怎样向团队解释取舍？",
    "zh-TW": "一個方案省錢，另一個省時間，你會怎麼和團隊討論取捨？",
    en: "One option costs less and another saves time. How would you explain that trade-off to the team?",
  },
  "physical-therapists": {
    zh: "康复进展比预期慢时，你会怎样和患者讨论下一步的目标？",
    "zh-TW": "復健進度比預期慢時，你會怎麼和患者討論下一個目標？",
    en: "How would you discuss the next goal with a patient whose progress is slower than expected?",
  },
  "technical-writers": {
    zh: "两位审稿人对同一步骤说法不一，你会怎样追问并核实操作？",
    "zh-TW": "兩位審稿人對同一個步驟有不同說法，你會怎麼追問、確認操作方式？",
    en: "Two reviewers disagree about a step in a guide. What would you ask them to clarify?",
  },
};
