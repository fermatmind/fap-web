import { expect, it } from "vitest";
import { compareFlagshipFields, expectFlagshipFaq, expectScoreExample } from "./helpers/flagship";

it.each([
  "“Wrong Item” “Agree” scores 4.",
  "“Item” “Agree” is option 4, scores 3.",
  "“Another item” “Agree” scores 4.",
  "“Item” “Disagree” scores 4.",
  "“Item” “Agree” scores 14.",
  "“Item” “Agree” scores 3. The next option scores 4.",
])("rejects a mismatched scoring example %s", copy => {
  expect(() => expectScoreExample(copy, "Item", "Agree", 4)).toThrow();
});

it("keeps the estimate with its comparison, even if the page totals match", () => {
  const source = { control: "SMD 0.47", before: "SMD 0.44" };
  expect(() => compareFlagshipFields(source, { control: source.before, before: source.control }, "en")).toThrow();
  expect(() => compareFlagshipFields(source, { ...source, control: "SMD 0.47%" }, "en")).toThrow();
});

it("checks visible answers, schema eligibility and graph duplicates", () => {
  const faq = [{ question: "Q", answer: "A" }];
  const node = { "@type": "FAQPage", mainEntity: [{ name: "Q", acceptedAnswer: { text: "A" } }] };
  const doc = new DOMParser().parseFromString(
    '<section id="faq"><details open><summary>Q</summary><p>A</p></details></section>', "text/html");
  expectFlagshipFaq(doc, faq, 1, false);
  const script = doc.createElement("script");
  script.type = "application/ld+json";
  doc.body.append(script);
  script.textContent = JSON.stringify({ "@graph": [node] });
  expectFlagshipFaq(doc, faq, 1);
  expect(() => expectFlagshipFaq(doc, faq, 1, false)).toThrow();
  expect(() => expectFlagshipFaq(doc, [{ question: "Q", answer: "B" }], 1)).toThrow();
  script.textContent = JSON.stringify([node, { "@graph": [node] }]);
  expect(() => expectFlagshipFaq(doc, faq, 1)).toThrow();
});
