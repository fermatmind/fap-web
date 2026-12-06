import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = process.cwd();
const FIXTURE_PATH = path.join(
  ROOT,
  "tests/contracts/fixtures/discoverability-foundation/structured-data-contract.v1.json"
);

type StructuredDataPageFamily = {
  name: string;
  source: string;
  authority: string;
  allowedTypes: string[];
  requiredTokens: string[];
  forbiddenTokens: string[];
};

type StructuredDataContractFixture = {
  version: string;
  requiredSchemaTypes: string[];
  rules: Record<string, string>;
  pageFamilies: StructuredDataPageFamily[];
  privateFlowSources: string[];
  forbiddenPrivateFlowTokens: string[];
};

function read(relPath: string): string {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

function readFixture(): StructuredDataContractFixture {
  return JSON.parse(fs.readFileSync(FIXTURE_PATH, "utf8")) as StructuredDataContractFixture;
}

describe("structured data contract", () => {
  it("documents the reconciled runtime schema authority for Discoverability Foundation", () => {
    const fixture = readFixture();
    const spec = read("docs/seo/structured-data-spec.md");

    expect(fixture.version).toBe("discoverability.structured_data_contract.v1");
    expect(spec).toContain(fixture.version);
    expect(fixture.requiredSchemaTypes).toEqual(
      expect.arrayContaining(["Quiz", "FAQPage", "Dataset", "WebPage", "BreadcrumbList", "SoftwareApplication"])
    );

    for (const schemaType of fixture.requiredSchemaTypes) {
      expect(spec).toContain(schemaType);
    }

    expect(fixture.rules).toMatchObject({
      quizRuntimeState: "visible_52_question_iq_landing_on_shared_test_detail",
      faqPageSource: "visible_faq_or_answer_surface_only",
      datasetSource: "dedicated_dataset_or_backend_dataset_bundle_only",
      softwareApplicationSource: "eligible_public_test_detail_visible_fields_only",
      productOfferReviewRatingSource: "not_emitted",
      careerJobOccupationAuthority: "backend_seo_surface_v1_structured_data_keys",
      privateFlows: "no_jsonld",
    });
    expect(spec).toContain("The public IQ test detail emits a `Quiz` node from the visible 52-question test");
    expect(spec).toContain("`FAQPage` must be derived from visible FAQ");
    expect(spec).toContain("`SoftwareApplication` is allowed only on eligible public test detail pages");
    expect(spec).toContain("`Product`, `Offer`, `Review`, and `AggregateRating` are not emitted");
    expect(spec).toContain("Backend-owned career JSON-LD");
  });

  it("keeps runtime source tokens aligned with the structured data page-family matrix", () => {
    const fixture = readFixture();

    for (const family of fixture.pageFamilies) {
      const source = read(family.source);

      for (const token of family.requiredTokens) {
        expect(source, `${family.name} must contain ${token}`).toContain(token);
      }

      for (const token of family.forbiddenTokens) {
        expect(source, `${family.name} must not contain ${token}`).not.toContain(token);
      }
    }
  });

  it("does not render JSON-LD from private flow route files", () => {
    const fixture = readFixture();

    for (const relPath of fixture.privateFlowSources) {
      const source = read(relPath);

      for (const token of fixture.forbiddenPrivateFlowTokens) {
        expect(source, `${relPath} must not contain ${token}`).not.toContain(token);
      }
    }
  });
});
